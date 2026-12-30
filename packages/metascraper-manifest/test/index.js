'use strict'

const test = require('ava').default

const createMetascraper = (...args) =>
  require('metascraper')([require('..')(...args)])

const createHtml = meta =>
  `<!DOCTYPE html>
<html lang="en">
<head>${meta.join('/n')}</head>
<body></body>
</html>`.trim()

test('provide `keyvOpts`', async t => {
  const cache = new Map()
  const url = 'https://test-webmanifest.vercel.app'
  const metascraper = createMetascraper({
    gotOpts: { retry: { limit: 0 } },
    keyvOpts: { store: cache }
  })

  const metadataOne = await metascraper({
    url,
    html: createHtml(['<link rel="manifest" href="/" importance="low">'])
  })

  t.truthy(cache.get(`${url}/`))
  t.truthy(metadataOne.logo)
  t.is(cache.size, 1)

  const { origin } = await serve(t, {})
  const metadataTwo = await metascraper({
    url: origin,
    html: createHtml(['<link rel="manifest" href="/" importance="low">'])
  })

  t.falsy(metadataTwo.logo)
  t.is(cache.size, 2)
})

test('does nothing if manifest URL is not reachable', async t => {
  const metascraper = createMetascraper()
  const url = 'https://www.linkedin.com/company/audiense/'
  const html = createHtml([
    '<link rel="manifest" href="https://static-exp1.licdn.com/sc/h/8ekldmhv4d8prk5sml735t6np">'
  ])
  const metadata = await metascraper({ url, html })
  t.snapshot(metadata)
})

test('does nothing if icons field at manifest is not present', async t => {
  const metascraper = createMetascraper()
  const url = 'https://www.linkedin.com/company/audiense/'
  const html = createHtml([
    '<link rel="manifest" href="https://test-webmanifest.vercel.app?icons=false&name=Lumeris&short_name=Lumeris">'
  ])
  const metadata = await metascraper({ url, html })
  t.snapshot(metadata)
})

test('from data uri', async t => {
  const metascraper = createMetascraper()
  const url = 'https://krafla-landing-g19o4bcij-trence.vercel.app/'
  const html = createHtml([
    '<link rel="manifest" href="data:application/json;base64,ewogIm5hbWUiOiAiQXBwIiwKICJpY29ucyI6IFsKICB7CiAgICJzcmMiOiAiXC9pY29uXC9hbmRyb2lkLWljb24tMzZ4MzYucG5nIiwKICAgInNpemVzIjogIjM2eDM2IiwKICAgInR5cGUiOiAiaW1hZ2VcL3BuZyIsCiAgICJkZW5zaXR5IjogIjAuNzUiCiAgfSwKICB7CiAgICJzcmMiOiAiXC9pY29uXC9hbmRyb2lkLWljb24tNDh4NDgucG5nIiwKICAgInNpemVzIjogIjQ4eDQ4IiwKICAgInR5cGUiOiAiaW1hZ2VcL3BuZyIsCiAgICJkZW5zaXR5IjogIjEuMCIKICB9LAogIHsKICAgInNyYyI6ICJcL2ljb25cL2FuZHJvaWQtaWNvbi03Mng3Mi5wbmciLAogICAic2l6ZXMiOiAiNzJ4NzIiLAogICAidHlwZSI6ICJpbWFnZVwvcG5nIiwKICAgImRlbnNpdHkiOiAiMS41IgogIH0sCiAgewogICAic3JjIjogIlwvaWNvblwvYW5kcm9pZC1pY29uLTk2eDk2LnBuZyIsCiAgICJzaXplcyI6ICI5Nng5NiIsCiAgICJ0eXBlIjogImltYWdlXC9wbmciLAogICAiZGVuc2l0eSI6ICIyLjAiCiAgfSwKICB7CiAgICJzcmMiOiAiXC9pY29uXC9hbmRyb2lkLWljb24tMTQ0eDE0NC5wbmciLAogICAic2l6ZXMiOiAiMTQ0eDE0NCIsCiAgICJ0eXBlIjogImltYWdlXC9wbmciLAogICAiZGVuc2l0eSI6ICIzLjAiCiAgfSwKICB7CiAgICJzcmMiOiAiXC9pY29uXC9hbmRyb2lkLWljb24tMTkyeDE5Mi5wbmciLAogICAic2l6ZXMiOiAiMTkyeDE5MiIsCiAgICJ0eXBlIjogImltYWdlXC9wbmciLAogICAiZGVuc2l0eSI6ICI0LjAiCiAgfQogXQp9">'
  ])
  const metadata = await metascraper({ url, html })
  t.snapshot(metadata)
})

test('does nothing if data uri is malformed', async t => {
  const metascraper = createMetascraper()
  const url = 'https://krafla-landing-g19o4bcij-trence.vercel.app/'
  const html = createHtml([
    '<link rel="manifest" href="data:application/json;base64,ewogIm5hbWUiOi">'
  ])
  const metadata = await metascraper({ url, html })
  t.snapshot(metadata)
})

test('vercel.com', async t => {
  const metascraper = createMetascraper()
  const url = 'https://vercel.com'
  const html = createHtml([
    '<link rel="manifest" href="/manifest.webmanifest">'
  ])
  const metadata = await metascraper({ url, html })
  t.is(
    metadata.description,
    'Build and deploy the best web experiences with the AI Cloud'
  )
  t.is(metadata.lang, null)
  t.is(metadata.publisher, 'Vercel')
  t.true(
    metadata.logo.endsWith('/front/favicon/vercel/android-chrome-512x512.png')
  )
  t.true(new URL(metadata.logo).hostname.includes('vercel'))
})

test.skip('linkedin.com', async t => {
  const metascraper = createMetascraper()
  const url = 'https://linkedin.com/Kikobeats/'
  const html = createHtml(['<link rel="manifest" href="/manifest.json">'])
  const metadata = await metascraper({ url, html })
  t.snapshot(metadata)
})

// CloudFlare Captcha is enabled
test.skip('medium.com', async t => {
  const metascraper = createMetascraper()
  const url =
    'https://medium.com/in-fitness-and-in-health/20-hard-won-fitness-lessons-from-my-20-year-fitness-journey-9971a8a8f0e1'
  const html = createHtml(['<link rel="manifest" href="/manifest.json">'])
  const metadata = await metascraper({ url, html })
  t.snapshot(metadata)
})

test('github.com', async t => {
  const metascraper = createMetascraper()
  const url = 'https://github.com/Kikobeats/'
  const html = createHtml(['<link rel="manifest" href="/manifest.json">'])
  const metadata = await metascraper({ url, html })
  t.snapshot(metadata)
})

test('youtube.com', async t => {
  const metascraper = createMetascraper()
  const url = 'https://www.youtube.com/feed/explore'
  const html = createHtml([
    '<link rel="manifest" href="/manifest.webmanifest" crossorigin="use-credentials">'
  ])
  const metadata = await metascraper({ url, html })
  t.snapshot(metadata)
})

const { createServer } = require('http')
const { once } = require('events')

const serve = async (t, routes) => {
  const requests = []
  const server = createServer((req, res) => {
    requests.push(req.url)
    const route = routes[req.url]
    if (route?.redirect) {
      res.statusCode = 301
      res.setHeader('location', route.redirect)
      return res.end()
    }
    if (route) {
      res.setHeader('content-type', 'application/manifest+json')
      return res.end(JSON.stringify(route))
    }
    res.statusCode = 404
    res.end()
  })
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  t.teardown(() => server.close())
  return { origin: `http://127.0.0.1:${server.address().port}`, requests }
}

const iconManifest = { icons: [{ src: 'icon-192.png', sizes: '192x192' }] }

test('a relative icon src resolves against the manifest url', async t => {
  const { origin } = await serve(t, {
    '/static/site.webmanifest': iconManifest
  })
  const metascraper = createMetascraper({ gotOpts: { retry: { limit: 0 } } })
  const { logo } = await metascraper({
    url: `${origin}/page/`,
    html: createHtml(['<link rel="manifest" href="/static/site.webmanifest">'])
  })
  t.is(logo, `${origin}/static/icon-192.png`)
})

test('a relative icon src resolves against the redirected manifest url', async t => {
  const { origin } = await serve(t, {
    '/site.webmanifest': { redirect: '/static/site.webmanifest' },
    '/static/site.webmanifest': iconManifest
  })
  const metascraper = createMetascraper({ gotOpts: { retry: { limit: 0 } } })
  const { logo } = await metascraper({
    url: `${origin}/page/`,
    html: createHtml(['<link rel="manifest" href="/site.webmanifest">'])
  })
  t.is(logo, `${origin}/static/icon-192.png`)
})

test('a relative manifest href starting with `data` is fetched', async t => {
  const { origin } = await serve(t, {
    '/page/data/site.webmanifest': iconManifest
  })
  const metascraper = createMetascraper({ gotOpts: { retry: { limit: 0 } } })
  const { logo } = await metascraper({
    url: `${origin}/page/`,
    html: createHtml(['<link rel="manifest" href="data/site.webmanifest">'])
  })
  t.is(logo, `${origin}/page/data/icon-192.png`)
})

test('an empty manifest href is not fetched', async t => {
  const { origin, requests } = await serve(t, {})
  const metascraper = createMetascraper({ gotOpts: { retry: { limit: 0 } } })
  const { logo } = await metascraper({
    url: `${origin}/page/`,
    html: createHtml(['<link rel="manifest" href="">'])
  })
  t.is(logo, null)
  t.deepEqual(requests, [])
})

test('a manifest whose icons are not a list keeps its other fields', async t => {
  const { origin } = await serve(t, {
    '/site.webmanifest': { description: 'an app', icons: 'icon.png' }
  })
  const metascraper = createMetascraper({ gotOpts: { retry: { limit: 0 } } })
  const { description, logo } = await metascraper({
    url: `${origin}/page/`,
    html: createHtml(['<link rel="manifest" href="/site.webmanifest">'])
  })
  t.is(description, 'an app')
  t.is(logo, null)
})

test('a cached manifest with a relative icon src resolves against the manifest url', async t => {
  const { origin, requests } = await serve(t, {})
  const manifestUrl = `${origin}/static/site.webmanifest`
  const cache = new Map([
    [manifestUrl, JSON.stringify({ value: iconManifest, expires: null })]
  ])
  const metascraper = createMetascraper({
    gotOpts: { retry: { limit: 0 } },
    keyvOpts: { store: cache }
  })
  const { logo } = await metascraper({
    url: `${origin}/page/`,
    html: createHtml(['<link rel="manifest" href="/static/site.webmanifest">'])
  })
  t.is(logo, `${origin}/static/icon-192.png`)
  t.deepEqual(requests, [])
})

test('a relative icon src in a data uri manifest resolves against the page url', async t => {
  const manifest = Buffer.from(
    JSON.stringify({ icons: [{ src: 'icon.png', sizes: '192x192' }] })
  ).toString('base64')
  const metascraper = createMetascraper()
  const { logo } = await metascraper({
    url: 'https://example.com/page/',
    html: createHtml([
      `<link rel="manifest" href="data:application/manifest+json;base64,${manifest}">`
    ])
  })
  t.is(logo, 'https://example.com/page/icon.png')
})

test('a null icon entry does not drop the manifest', async t => {
  const { origin } = await serve(t, {
    '/site.webmanifest': {
      icons: [null, { src: 'icon-192.png', sizes: '192x192' }]
    }
  })
  const metascraper = createMetascraper({ gotOpts: { retry: { limit: 0 } } })
  const { logo } = await metascraper({
    url: `${origin}/page/`,
    html: createHtml(['<link rel="manifest" href="/site.webmanifest">'])
  })
  t.is(logo, `${origin}/icon-192.png`)
})

test('a javascript manifest href is ignored', async t => {
  const metascraper = createMetascraper()
  const { logo } = await metascraper({
    url: 'https://example.com/page/',
    html: createHtml(['<link rel="manifest" href="javascript:void(0)">'])
  })
  t.is(logo, null)
})

test('an uppercase data uri scheme is read as a data uri', async t => {
  const manifest = Buffer.from(
    JSON.stringify({ icons: [{ src: 'icon.png', sizes: '192x192' }] })
  ).toString('base64')
  const metascraper = createMetascraper()
  const { logo } = await metascraper({
    url: 'https://example.com/page/',
    html: createHtml([
      `<link rel="manifest" href="DATA:application/manifest+json;base64,${manifest}">`
    ])
  })
  t.is(logo, 'https://example.com/page/icon.png')
})

test('an icon with several sizes is ranked by its biggest one', async t => {
  const metascraper = createMetascraper()
  const manifest = {
    icons: [
      { src: '/icon-192.png', sizes: '192x192' },
      { src: '/icon.ico', sizes: '16x16 32x32 512x512' }
    ]
  }
  const html = createHtml([
    `<link rel="manifest" href='data:application/json,${JSON.stringify(
      manifest
    )}'>`
  ])
  const metadata = await metascraper({ url: 'https://example.com', html })
  t.is(metadata.logo, 'https://example.com/icon.ico')
})
