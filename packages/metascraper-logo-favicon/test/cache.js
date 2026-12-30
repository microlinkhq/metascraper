'use strict'

const test = require('ava').default

const createRules = require('..')
const { routeTo, runServer } = require('./helpers')

const {
  createFavicon,
  createGetLogo,
  google,
  resolveFaviconUrl,
  resolveFaviconUrlOrThrow
} = createRules

const REQUEST_TIMEOUT = 3000

const SITE = 'https://example.com/'
const ICO = `${SITE}favicon.ico`
const PNG = `${SITE}favicon.png`
const GOOGLE = 'https://www.google.com/s2/favicons'

const iconType = req =>
  req.url.endsWith('.ico') ? 'image/x-icon' : 'image/png'

const icon = (req, res) => {
  res.setHeader('content-type', iconType(req))
  res.end(Buffer.from([0, 0, 1, 0]))
}

const status = statusCode => (_, res) => {
  res.statusCode = statusCode
  res.end()
}

const hang = () => {}

const reset = req => req.socket.destroy()

const cutBeforeTheBody = (req, res) => {
  res.setHeader('content-type', iconType(req))
  res.flushHeaders()
  setImmediate(() => res.destroy())
}

const markup = (req, res) => {
  res.setHeader('content-type', iconType(req))
  res.end('<html></html>')
}

const page = (_, res) => {
  res.setHeader('content-type', 'text/html')
  res.end('<html></html>')
}

const redirectLoop = (req, res) => {
  res.writeHead(302, { location: req.url })
  res.end()
}

const byUrl = (handlers, fallback) => (req, res) =>
  (handlers[`https://${req.headers.host}${req.url}`] ?? fallback)(req, res)

const runSite = async (t, handler) => {
  const site = { handler, requests: [] }
  const url = await runServer(t, async ({ req, res }) => {
    site.requests.push(`https://${req.headers.host}${req.url}`)
    site.handler(req, res)
  })
  site.gotOpts = { retry: 0, timeout: REQUEST_TIMEOUT, request: routeTo(url) }
  return site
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

const setup = async (t, handler, opts) => {
  const site = await runSite(t, handler)
  const store = new Map()
  const getLogo = createGetLogo({
    gotOpts: site.gotOpts,
    keyvOpts: { store },
    withFavicon: true,
    withGoogle: false,
    ...opts
  })
  return { site, store, getLogo: () => getLogo(SITE) }
}

const FAILURES = [
  ['a timeout', hang],
  ['a reset connection', reset],
  ['a connection cut before the body', cutBeforeTheBody],
  ['a 408', status(408)],
  ['a 429', status(429)],
  ['a 500', status(500)],
  ['a 503', status(503)]
]

for (const [name, handler] of FAILURES) {
  test(`look the icon up again five minutes after ${name}`, async t => {
    const { site, store, getLogo } = await setup(t, handler)

    t.is(await getLogo(), undefined)
    site.handler = icon
    site.requests = []
    t.is(await getLogo(), undefined)
    t.deepEqual(site.requests, [])
    expireAfter(store, FIVE_MINUTES)
    t.is(await getLogo(), ICO)
  })
}

const ABSENCES = [
  ['a 403', status(403)],
  ['a 404', status(404)],
  ['a 410', status(410)],
  ['a page instead of an icon', page],
  ['markup labelled as an icon', markup],
  ['a redirect loop', redirectLoop]
]

for (const [name, handler] of ABSENCES) {
  test(`cache the absence after ${name}`, async t => {
    const { site, store, getLogo } = await setup(t, handler)

    t.is(await getLogo(), undefined)
    site.handler = icon
    expireAfter(store, FIVE_MINUTES)
    site.requests = []
    t.is(await getLogo(), undefined)
    t.deepEqual(site.requests, [])
  })
}

for (const [failed, absent] of [
  [ICO, PNG],
  [PNG, ICO]
]) {
  test(`look the icon up again when ${failed} failed and ${absent} is absent`, async t => {
    const { site, store, getLogo } = await setup(
      t,
      byUrl({ [failed]: status(503), [absent]: status(404) })
    )

    t.is(await getLogo(), undefined)
    expireAfter(store, FIVE_MINUTES)
    site.handler = byUrl({ [failed]: icon, [absent]: status(404) })
    t.is(await getLogo(), failed)
  })
}

test('cache the icon a fallback answers when a better candidate failed', async t => {
  const { site, getLogo } = await setup(
    t,
    byUrl({ [ICO]: status(503), [PNG]: icon })
  )

  t.is(await getLogo(), PNG)
  t.deepEqual(site.requests, [ICO, PNG])
  site.handler = icon
  site.requests = []
  t.is(await getLogo(), PNG)
  t.deepEqual(site.requests, [])
})

test('look the icon up again when only google failed', async t => {
  const { site, store, getLogo } = await setup(
    t,
    byUrl({ [GOOGLE]: status(503) }, status(404)),
    { withGoogle: true }
  )

  t.is(await getLogo(), undefined)
  expireAfter(store, FIVE_MINUTES)
  site.handler = byUrl({ [GOOGLE]: icon }, status(404))
  t.is(await getLogo(), google.url(SITE))
})

test('cache the absence when google has no icon either', async t => {
  const { site, getLogo } = await setup(t, status(404), { withGoogle: true })

  t.is(await getLogo(), undefined)
  t.deepEqual(site.requests, [ICO, PNG, GOOGLE])
  site.handler = icon
  site.requests = []
  t.is(await getLogo(), undefined)
  t.deepEqual(site.requests, [])
})

test('look the icon up again when the default `resolveFaviconUrl` is passed', async t => {
  const { site, store, getLogo } = await setup(t, status(503), {
    resolveFaviconUrl
  })

  t.is(await getLogo(), undefined)
  expireAfter(store, FIVE_MINUTES)
  site.handler = icon
  t.is(await getLogo(), ICO)
})

test('cache the absence when a custom `resolveFaviconUrl` returns undefined', async t => {
  const seen = []
  const { getLogo } = await setup(t, icon, {
    resolveFaviconUrl: async url => {
      seen.push(url)
    }
  })

  t.is(await getLogo(), undefined)
  t.is(await getLogo(), undefined)
  t.deepEqual(seen, [ICO, PNG])
})

test('look the icon up again when a custom `resolveFaviconUrl` throws', async t => {
  let isDown = true
  const { store, getLogo } = await setup(t, icon, {
    resolveFaviconUrl: async url => {
      if (isDown) throw new TypeError('fetch failed')
      return { url }
    }
  })

  t.is(await getLogo(), undefined)
  isDown = false
  expireAfter(store, FIVE_MINUTES)
  t.is(await getLogo(), ICO)
})

test('look the icon up again when a function around `resolveFaviconUrlOrThrow` failed', async t => {
  const { site, store, getLogo } = await setup(t, status(503), {
    resolveFaviconUrl: async (...args) => resolveFaviconUrlOrThrow(...args)
  })

  t.is(await getLogo(), undefined)
  expireAfter(store, FIVE_MINUTES)
  site.handler = icon
  t.is(await getLogo(), ICO)
})

test('cache the absence a function around `resolveFaviconUrlOrThrow` answered', async t => {
  const { site, getLogo } = await setup(t, status(404), {
    resolveFaviconUrl: async (...args) => resolveFaviconUrlOrThrow(...args)
  })

  t.is(await getLogo(), undefined)
  site.handler = icon
  t.is(await getLogo(), undefined)
  t.deepEqual(site.requests, [ICO, PNG])
})

test('a failed download never outlives the `ttl` of the cache', async t => {
  const store = new Map()
  const ttl = 60 * 1000
  const { site, getLogo } = await setup(t, status(503), {
    keyvOpts: { store, ttl }
  })

  t.is(await getLogo(), undefined)
  site.handler = icon
  expireAfter(store, ttl)
  t.is(await getLogo(), ICO)
})

test('try the next <link> icon when a custom `resolveFaviconUrl` throws', async t => {
  const metascraper = require('metascraper')([
    createRules({
      google: false,
      resolveFaviconUrl: async url => {
        if (url.endsWith('big.png')) throw new Error('down')
        return { url }
      }
    })
  ])
  const { logo } = await metascraper({
    url: SITE,
    html: '<link rel="icon" sizes="64x64" href="/big.png"><link rel="icon" sizes="32x32" href="/small.png">'
  })

  t.is(logo, `${SITE}small.png`)
})

test('a <link> icon that failed is used by the next page', async t => {
  const linked = `${SITE}linked.png`
  const site = await runSite(t, byUrl({ [linked]: status(503) }, icon))
  const metascraper = require('metascraper')([
    createRules({ google: false, gotOpts: site.gotOpts })
  ])
  const input = { url: SITE, html: '<link rel="icon" href="/linked.png">' }

  t.is((await metascraper(input)).logo, ICO)
  site.handler = icon
  t.is((await metascraper(input)).logo, linked)
})

test('a page asks for each icon that fails once', async t => {
  const site = await runSite(t, status(503))
  const metascraper = require('metascraper')([
    createRules({ google: false, gotOpts: site.gotOpts })
  ])

  t.is((await metascraper({ url: `${SITE}post` })).logo, null)
  t.deepEqual(site.requests, [ICO, PNG])
})

test('a subdomain page asks for the icons of the root domain too', async t => {
  const site = await runSite(t, status(503))
  const metascraper = require('metascraper')([
    createRules({ google: false, gotOpts: site.gotOpts })
  ])

  t.is((await metascraper({ url: 'https://blog.example.com/' })).logo, null)
  t.deepEqual(site.requests, [
    'https://blog.example.com/favicon.ico',
    'https://blog.example.com/favicon.png',
    ICO,
    PNG
  ])
})

test('the exported resolvers answer undefined after a failed download', async t => {
  const { gotOpts } = await runSite(t, status(503))
  const contentTypes = ['image/png']

  t.is(await resolveFaviconUrl(PNG, contentTypes, gotOpts), undefined)
  t.is(await createFavicon(['png', contentTypes])(SITE, { gotOpts }), undefined)
  t.is(await google(SITE, { gotOpts }), undefined)
})

test('reject when an option is wrong rather than taking it as a failed download', async t => {
  const { site, getLogo } = await setup(t, icon, { gotOpts: { maxBody: -1 } })

  await t.throwsAsync(getLogo(), { instanceOf: TypeError })
  t.deepEqual(site.requests, [])
})
