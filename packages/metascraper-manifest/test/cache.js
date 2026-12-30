'use strict'

const { createServer } = require('http')
const { load } = require('cheerio')
const { once } = require('events')
const test = require('ava').default

const createRules = require('..')

const REQUEST_TIMEOUT = 3000

const EMPTY = { lang: null, description: null, publisher: null, logo: null }

const FOUND = { lang: 'es', description: 'an app', publisher: 'App' }

const manifest = (_, res) => {
  res.setHeader('content-type', 'application/manifest+json')
  res.end(
    JSON.stringify({
      lang: 'es',
      description: 'an app',
      short_name: 'App',
      icons: [{ src: '/icon.png', sizes: '192x192' }]
    })
  )
}

const status =
  (statusCode, body = '') =>
    (_, res) => {
      res.statusCode = statusCode
      res.end(body)
    }

const hang = () => {}

const reset = req => req.socket.destroy()

const cutBody = (_, res) => {
  res.writeHead(200, { 'content-length': 1000 })
  res.write('{"lang":', () => res.destroy())
}

const redirectLoop = (req, res) => {
  res.writeHead(302, { location: req.url })
  res.end()
}

const FIVE_MINUTES = 5 * 60 * 1000

const expireAfter = (store, ms) => {
  for (const [key, raw] of store) {
    const { value, expires } = JSON.parse(raw)
    store.set(
      key,
      JSON.stringify({ value, expires: expires && expires - ms - 1 })
    )
  }
}

const setup = async (t, handler, { gotOpts, ttl, rules = [] } = {}) => {
  const site = { handler, requests: [] }
  const server = createServer((req, res) => {
    site.requests.push(req.url)
    site.handler(req, res)
  })
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  t.teardown(() => server.close())

  const url = `http://127.0.0.1:${server.address().port}/`
  const store = new Map()
  const metascraper = require('metascraper')([
    createRules({
      gotOpts: {
        retry: { limit: 0 },
        timeout: { request: REQUEST_TIMEOUT },
        ...gotOpts
      },
      keyvOpts: { store, ttl }
    }),
    ...rules
  ])
  const html = '<link rel="manifest" href="/manifest.json">'
  const scrape = input => metascraper({ url, html, ...input })
  return {
    found: { ...FOUND, logo: `${url}icon.png` },
    site,
    store,
    scrape,
    url
  }
}

const FAILURES = [
  ['a timeout', hang],
  ['a reset connection', reset],
  ['a connection cut in the middle of the body', cutBody],
  ['a 408', status(408)],
  ['a 429', status(429)],
  ['a 500', status(500)],
  ['a 503', status(503)]
]

for (const [name, handler] of FAILURES) {
  test(`download the manifest again five minutes after ${name}`, async t => {
    const { found, site, store, scrape } = await setup(t, handler)

    t.deepEqual(await scrape(), EMPTY)
    site.handler = manifest
    t.deepEqual(await scrape(), EMPTY)
    t.is(site.requests.length, 1)
    expireAfter(store, FIVE_MINUTES)
    t.deepEqual(await scrape(), found)
  })
}

const ABSENCES = [
  ['a 403', status(403)],
  ['a 404', status(404)],
  ['a 410', status(410)],
  ['a body that is not JSON', status(200, '<html></html>')],
  ['an empty body', status(200)],
  ['a JSON body that is null', status(200, 'null')],
  ['a JSON body that is false', status(200, 'false')],
  ['a redirect loop', redirectLoop]
]

for (const [name, handler] of ABSENCES) {
  test(`cache the absence after ${name}`, async t => {
    const { site, store, scrape } = await setup(t, handler)

    t.deepEqual(await scrape(), EMPTY)
    site.handler = manifest
    expireAfter(store, FIVE_MINUTES)
    site.requests = []
    t.deepEqual(await scrape(), EMPTY)
    t.deepEqual(site.requests, [])
  })
}

test('a field that reads the manifest after it failed does not download it again', async t => {
  let onFailedManifest
  const failedManifest = new Promise(resolve => {
    onFailedManifest = resolve
  })
  const { site, scrape } = await setup(t, status(503), {
    rules: [{ description: [() => onFailedManifest()] }]
  })
  const waitForFailure = { logo: [() => failedManifest] }

  t.deepEqual(await scrape({ rules: [waitForFailure] }), EMPTY)
  t.is(site.requests.length, 1)
})

test('a manifest that failed leaves the other fields as they are', async t => {
  const { scrape } = await setup(t, status(503), {
    rules: [
      {
        title: [() => 'a title'],
        lang: [() => 'en'],
        description: [() => 'a page']
      }
    ]
  })

  t.deepEqual(await scrape(), {
    ...EMPTY,
    title: 'a title',
    lang: 'en',
    description: 'a page'
  })
})

test('a failure is not taken for a manifest when `throwHttpErrors` is off', async t => {
  const { found, site, store, scrape } = await setup(
    t,
    status(503, '{"description":"try later"}'),
    { gotOpts: { throwHttpErrors: false } }
  )

  t.deepEqual(await scrape(), EMPTY)
  expireAfter(store, FIVE_MINUTES)
  site.handler = manifest
  t.deepEqual(await scrape(), found)
})

test('a failed download never outlives the `ttl` of the cache', async t => {
  const ttl = 60 * 1000
  const { found, site, store, scrape } = await setup(t, status(503), { ttl })

  t.deepEqual(await scrape(), EMPTY)
  site.handler = manifest
  expireAfter(store, ttl)
  t.deepEqual(await scrape(), found)
})

const PAGE = '<link rel="manifest" href="manifest.json">'

test('a page parsed once and read under another URL gets the manifest of that URL', async t => {
  const { site, scrape, url } = await setup(t, manifest)
  const htmlDom = load(PAGE)

  await scrape({ htmlDom })
  await scrape({ htmlDom, url: `${url}blog/` })
  t.deepEqual(site.requests, ['/manifest.json', '/blog/manifest.json'])
})

test('a page parsed once and read again downloads a manifest that failed', async t => {
  const { found, site, store, scrape } = await setup(t, status(503))
  const htmlDom = load(PAGE)

  t.deepEqual(await scrape({ htmlDom }), EMPTY)
  expireAfter(store, FIVE_MINUTES)
  site.handler = manifest
  t.deepEqual(await scrape({ htmlDom }), found)
})

test('a page parsed once and read again after the cache expired gets the new manifest', async t => {
  const { site, store, scrape } = await setup(t, manifest)
  const htmlDom = load(PAGE)

  await scrape({ htmlDom })
  store.clear()
  await scrape({ htmlDom })
  t.is(site.requests.length, 2)
})
