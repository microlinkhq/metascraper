'use strict'

const { readFile } = require('fs/promises')
const { resolve } = require('path')
const test = require('ava').default

const { runServer, runImageServer } = require('./helpers')

const createMetascraper = opts => require('metascraper')([require('..')(opts)])

const createHtml = meta =>
  `<!DOCTYPE html>
<html lang="en">
<head>${meta.join('/n')}</head>
<body></body>
</html>`.trim()

const VERGE_CDN = 'https://cdn.vox-cdn.com/'

const readVergeFixture = async baseUrl =>
  (
    await readFile(resolve(__dirname, 'fixtures/theverge.html'), 'utf8')
  ).replaceAll(VERGE_CDN, baseUrl)

const readmePickFn = (sizes, { pickBiggerSize, ...opts }) => {
  const appleTouchIcon = sizes.find(item => item.rel?.includes('apple'))
  return appleTouchIcon ? appleTouchIcon.url : pickBiggerSize(sizes, opts)
}

test('provide `keyvOpts`', async t => {
  const cache = new Map()
  const hitUrl = await runServer(t, async ({ req, res }) => {
    if (req.url === '/favicon.ico') {
      res.setHeader('content-type', 'image/x-icon')
      res.end(Buffer.from([0, 0, 1, 0]))
      return
    }
    res.statusCode = 404
    res.end()
  })
  const missUrl = await runServer(t, async ({ res }) => {
    res.statusCode = 404
    res.end()
  })
  const metascraper = createMetascraper({
    keyvOpts: { store: cache },
    google: false,
    rootFavicon: false
  })

  const metadataOne = await metascraper({ url: hitUrl })
  t.truthy(metadataOne.logo)
  t.is(cache.size, 1)

  const metadataTwo = await metascraper({ url: missUrl })
  t.falsy(metadataTwo.logo)
  t.is(cache.size, 2)
})

test('provide `pickFn`', async t => {
  const url = await runImageServer(t)
  const cdnUrl = await runImageServer(t)
  const html = await readVergeFixture(cdnUrl)

  const metascraper = createMetascraper({ pickFn: readmePickFn })
  const metadata = await metascraper({ url, html })
  t.is(
    metadata.logo,
    `${cdnUrl}uploads/chorus_asset/file/7395359/ios-icon.0.png`
  )
})

test('README `pickFn` falls back to the bigger size', async t => {
  const resolveFaviconUrl = async url => ({ url })
  const metascraper = createMetascraper({
    pickFn: readmePickFn,
    resolveFaviconUrl,
    favicon: false,
    google: false,
    rootFavicon: false
  })
  const html = createHtml([
    '<link rel="icon" href="/icon.png">',
    '<meta name="msapplication-TileImage" content="/tile.png">'
  ])
  const metadata = await metascraper({ url: 'https://example.com', html })
  t.is(metadata.logo, 'https://example.com/icon.png')
})

test('a <link rel=icon> gets the same content types as /favicon.<ext>', async t => {
  const seen = []
  const resolveFaviconUrl = async (url, contentTypes) => {
    seen.push(contentTypes)
  }
  const metascraper = createMetascraper({
    resolveFaviconUrl,
    favicon: false,
    google: false,
    rootFavicon: false
  })
  const html = createHtml([
    '<link rel="icon" href="/icon.png">',
    '<link rel="icon" href="/icon.ico">',
    '<link rel="icon" href="/icon.svg">'
  ])
  await metascraper({ url: 'https://example.com', html })
  t.deepEqual(seen, [
    ['image/png'],
    undefined,
    ['image/vnd.microsoft.icon', 'image/x-icon']
  ])
})

test('a resolver cannot change the content types other instances check', async t => {
  const seen = []
  const resolveFaviconUrl = async (url, contentTypes) => {
    seen.push(contentTypes)
  }
  const metascraper = createMetascraper({
    resolveFaviconUrl,
    google: false,
    rootFavicon: false
  })
  const html = createHtml(['<link rel="icon" href="/icon.png">'])
  await metascraper({ url: 'https://example.com', html })
  t.is(seen.length, 3)
  t.true(seen.every(contentTypes => Object.isFrozen(contentTypes)))
})

test('`pickFn` gets the bigger size by default', async t => {
  const url = await runImageServer(t)
  const cdnUrl = await runImageServer(t)
  const html = await readVergeFixture(cdnUrl)
  const metascraper = createMetascraper()
  const metadata = await metascraper({ url, html })
  t.is(
    metadata.logo,
    `${cdnUrl}uploads/chorus_asset/file/7395351/android-chrome-192x192.0.png`
  )
})

test('create an absolute favicon url if the logo is not present', async t => {
  const url = await runImageServer(t)
  const metascraper = createMetascraper()
  const metadata = await metascraper({ url })
  t.is(metadata.logo, `${url}favicon.ico`)
})

test('get the biggest icon possible', async t => {
  const url = await runImageServer(t)
  const metascraper = createMetascraper()
  const html = createHtml([
    '<link rel="apple-touch-icon" href="/favicon/apple-touch-icon-57x57.png" sizes="57x57"/>',
    '<link rel="apple-touch-icon" href="/favicon/apple-touch-icon-60x60.png" sizes="60x60"/>',
    '<link rel="apple-touch-icon" href="/favicon/apple-touch-icon-72x72.png" sizes="72x72"/>',
    '<link rel="apple-touch-icon" href="/favicon/apple-touch-icon-76x76.png" sizes="76x76"/>',
    '<link rel="apple-touch-icon" href="/favicon/apple-touch-icon-114x114.png" sizes="114x114"/>',
    '<link rel="apple-touch-icon" href="/favicon/apple-touch-icon-120x120.png" sizes="120x120"/>',
    '<link rel="apple-touch-icon" href="/favicon/apple-touch-icon-144x144.png" sizes="144x144"/>',
    '<link rel="apple-touch-icon" href="/favicon/apple-touch-icon-152x152.png" sizes="152x152"/>',
    '<link rel="apple-touch-icon" href="/favicon/apple-touch-icon-180x180.png" sizes="180x180"/>',
    '<link rel="apple-touch-icon" href="/favicon/apple-touch-icon-256x256.png" sizes="256x256"/>'
  ])
  const metadata = await metascraper({ url, html })
  t.is(metadata.logo, `${url}favicon/apple-touch-icon-256x256.png`)
})

test("don't resolve root path as logo", async t => {
  const url = await runImageServer(t)
  const metascraper = createMetascraper({
    favicon: false,
    google: false,
    rootFavicon: false
  })
  const html = createHtml([
    '<link rel="icon" type="image/x-icon">',
    '<link rel="icon" type="image/x-icon" href="">',
    `<link rel="icon" type="image/x-icon" href="${url}">`,
    '<link rel="icon" type="image/x-icon" href>'
  ])
  const metadata = await metascraper({ url, html })
  t.is(metadata.logo, null)
})

test("don't treat TileColor or fragment icon values as logo", async t => {
  const url = 'https://example.com/article'
  const metascraper = createMetascraper({
    google: false,
    favicon: false,
    rootFavicon: false
  })
  const html = createHtml([
    '<meta name="msapplication-TileColor" content="#ffc40d">',
    '<link rel="icon" href="#000000">'
  ])
  const metadata = await metascraper({ url, html })
  t.is(metadata.logo, null)
})

test('get the biggest respecting the format', async t => {
  const url = await runImageServer(t)
  const metascraper = createMetascraper()
  const html = createHtml([
    '<link rel="icon" type="image/png" href="/fluidicon.png" sizes="96x96">',
    '<link rel="icon" type="image/x-icon" href="/favicon.ico" sizes="128x128">'
  ])
  const metadata = await metascraper({ url, html })
  t.is(metadata.logo, `${url}fluidicon.png`)
})

test('detect `rel="fluid-icon"`', async t => {
  const url = await runImageServer(t)
  const metascraper = createMetascraper()
  const html = createHtml([
    `<link rel="fluid-icon" href="${url}fluidicon.png" title="GitHub">`
  ])
  const metadata = await metascraper({ url, html })
  t.is(metadata.logo, `${url}fluidicon.png`)
})

test('detect `rel="mask-icon"`', async t => {
  const url = await runImageServer(t)
  const cdnUrl = await runImageServer(t)
  const metascraper = createMetascraper()
  const html = createHtml([
    `<link rel="mask-icon" href="${cdnUrl}pinned-octocat.svg" color="#000000">`
  ])
  const metadata = await metascraper({ url, html })
  t.is(metadata.logo, `${cdnUrl}pinned-octocat.svg`)
})

test('detect `rel="alternate icon"`', async t => {
  const url = await runImageServer(t)
  const cdnUrl = await runImageServer(t)
  const metascraper = createMetascraper()
  const html = createHtml([
    `<link rel="alternate icon" class="js-site-favicon" type="image/png" href="${cdnUrl}favicons/favicon-dark.png">`
  ])
  const metadata = await metascraper({ url, html })
  t.is(metadata.logo, `${cdnUrl}favicons/favicon-dark.png`)
})

test('detect `rel="icon"`', async t => {
  const url = await runImageServer(t)
  const cdnUrl = await runImageServer(t)
  const metascraper = createMetascraper()
  const html = createHtml([
    `<link rel="icon" class="js-site-favicon" type="image/svg+xml" href="${cdnUrl}favicons/favicon-dark.svg">`
  ])
  const metadata = await metascraper({ url, html })
  t.is(metadata.logo, `${cdnUrl}favicons/favicon-dark.svg`)
})

test('detect `rel="apple-touch-icon-precomposed"`', async t => {
  const url = await runImageServer(t)
  const metascraper = createMetascraper()
  const html = createHtml([
    '<link rel="apple-touch-icon-precomposed" sizes="144x144" href="logo/apple-touch-icon.png">'
  ])
  const metadata = await metascraper({ url, html })
  t.is(metadata.logo, `${url}logo/apple-touch-icon.png`)
})

test('detect `rel="apple-touch-icon"`', async t => {
  const url = await runImageServer(t)
  const metascraper = createMetascraper()
  const html = createHtml([
    '<link rel="apple-touch-icon" sizes="144x144" href="logo/apple-touch-icon.png">'
  ])
  const metadata = await metascraper({ url, html })
  t.is(metadata.logo, `${url}logo/apple-touch-icon.png`)
})

test('detect `rel="shortcut icon"`', async t => {
  const url = await runImageServer(t)
  const metascraper = createMetascraper()
  const html = createHtml([
    '<link rel="shortcut icon" href="logo/favicon.ico">'
  ])
  const metadata = await metascraper({ url, html })
  t.is(metadata.logo, `${url}logo/favicon.ico`)
})

test('detect `rel="mask icon"`', async t => {
  const url = await runImageServer(t)
  const cdnUrl = await runImageServer(t)
  const metascraper = createMetascraper()
  const html = createHtml([
    `<link rel="mask-icon" href="${cdnUrl}favicon/round-2/safari-pinned-tab.svg" color="#000000" importance="low">`
  ])
  const metadata = await metascraper({ url, html })
  t.is(metadata.logo, `${cdnUrl}favicon/round-2/safari-pinned-tab.svg`)
})

test('square logos has priority', async t => {
  const url = await runImageServer(t)
  const cdnUrl = await runImageServer(t)
  const metascraper = createMetascraper()
  const html = createHtml([
    `<meta name="msapplication-wide310x150logo" content="${cdnUrl}assets/eng-e-558x270.png">`,
    `<link rel="apple-touch-icon" sizes="114x114" href="${cdnUrl}assets/apple-touch-icon-152x152.png">`
  ])
  const metadata = await metascraper({ url, html })
  t.is(metadata.logo, `${cdnUrl}assets/apple-touch-icon-152x152.png`)
})

test('detect size from `sizes`', async t => {
  const url = await runImageServer(t)
  const metascraper = createMetascraper()
  const html = createHtml([
    '<link rel="icon" sizes="16x16 32x32 64x64" href="logo/favicon.ico">'
  ])
  const metadata = await metascraper({ url, html })
  t.is(metadata.logo, `${url}logo/favicon.ico`)
})

test('an icon with several `sizes` is ranked by its biggest one', async t => {
  const url = await runImageServer(t)
  const metascraper = createMetascraper()
  const html = createHtml([
    '<link rel="icon" type="image/png" sizes="32x32" href="logo/favicon-32x32.png">',
    '<link rel="icon" sizes="16x16 32x32 256x256" href="logo/favicon.ico">'
  ])
  const metadata = await metascraper({ url, html })
  t.is(metadata.logo, `${url}logo/favicon.ico`)
})

for (const sizes of [
  '16x16 256X256',
  '16x16 x 256x256',
  '256x256 128x512',
  '256x256 foox512'
]) {
  test(`\`sizes="${sizes}"\` is ranked as 256x256`, async t => {
    const url = await runImageServer(t)
    const metascraper = createMetascraper()
    const html = createHtml([
      '<link rel="icon" type="image/png" sizes="32x32" href="logo/favicon-32x32.png">',
      `<link rel="icon" sizes="${sizes}" href="logo/favicon.ico">`
    ])
    const metadata = await metascraper({ url, html })
    t.is(metadata.logo, `${url}logo/favicon.ico`)
  })
}

for (const sizes of ['16x16 512x512oops', '16x16 foo512x512']) {
  test(`\`sizes="${sizes}"\` is ranked as 16x16`, async t => {
    const url = await runImageServer(t)
    const metascraper = createMetascraper()
    const html = createHtml([
      '<link rel="icon" type="image/png" sizes="32x32" href="logo/favicon-32x32.png">',
      `<link rel="icon" sizes="${sizes}" href="logo/favicon.ico">`
    ])
    const metadata = await metascraper({ url, html })
    t.is(metadata.logo, `${url}logo/favicon-32x32.png`)
  })
}

test('use non square logo as in the worst scenario', async t => {
  const url = await runImageServer(t)
  const cdnUrl = await runImageServer(t)
  const metascraper = createMetascraper()
  const html = createHtml([
    `<meta name="msapplication-wide210x50logo" content="${cdnUrl}assets/eng-e-458x170.png">`,
    `<meta name="msapplication-wide310x150logo" content="${cdnUrl}assets/eng-e-558x270.png">`
  ])
  const metadata = await metascraper({ url, html })
  t.is(metadata.logo, `${cdnUrl}assets/eng-e-558x270.png`)
})

test('resolve logo using favicon associated with the domain', async t => {
  const url = await runImageServer(t)
  const metascraper = createMetascraper()
  const metadata = await metascraper({ url: `${url}foo/bar` })
  t.is(metadata.logo, `${url}favicon.ico`)
})

test('resolve logo using favicon should be an image content-type', async t => {
  const url = 'https://vercel.app'
  const metascraper = createMetascraper()
  const metadata = await metascraper({ url })
  t.true(metadata.logo.includes('gstatic'))
})

test('resolve logo using from google associated with the domain', async t => {
  const url = 'https://vercel.app'
  const metascraper = createMetascraper()
  const metadata = await metascraper({ url })
  t.true(metadata.logo.includes('gstatic'))
})

test('avoid empty data URI', async t => {
  const url = await runImageServer(t)
  const html = '<link rel="icon" href="data:,">'
  const metascraper = createMetascraper()
  const metadata = await metascraper({ url, html })
  t.is(metadata.logo, `${url}favicon.ico`)
})

test('avoid wrong data URI', async t => {
  const url = await runImageServer(t)
  const html = '<link rel="icon" href="data:">'
  const metascraper = createMetascraper()
  const metadata = await metascraper({ url, html })
  t.is(metadata.logo, `${url}favicon.ico`)
})

test("favicon.ico detected in HTML markup can't be random content-type", async t => {
  const url = await runServer(t, async ({ res }) => {
    res.setHeader('content-type', 'image/svg+xml')
    res.end('<svg></svg>')
  })

  const html =
    '<link rel="icon" href="/favicon.ico" type="image/x-icon" sizes="120x116">'
  const metascraper = createMetascraper({ google: false })
  const metadata = await metascraper({ url, html })
  t.is(metadata.logo, null)
})

test("don't trust in favicon.ico content-type", async t => {
  const url = await runServer(t, async ({ res }) => {
    res.setHeader('content-type', 'image/x-icon')
    res.end('<svg></svg>')
  })

  const html =
    '<link rel="icon" href="/favicon.ico" type="image/x-icon" sizes="120x116">'
  const metascraper = createMetascraper({ google: false })
  const metadata = await metascraper({ url, html })
  t.is(metadata.logo, null)
})

test('favicon.ico detected in HTML markup can be `image/x-icon` content-type', async t => {
  const url = await runServer(t, async ({ res }) => {
    res.setHeader('content-type', 'image/x-icon')
    res.end()
  })

  const html =
    '<link rel="icon" href="/favicon.ico" type="image/x-icon" sizes="120x116">'
  const metascraper = createMetascraper()
  const metadata = await metascraper({ url, html })
  t.is(metadata.logo, `${url}favicon.ico`)
})

test('favicon.ico detected in HTML markup can be `image/vnd.microsoft.icon` content-type', async t => {
  const url = await runServer(t, async ({ res }) => {
    res.setHeader('content-type', 'image/vnd.microsoft.icon')
    res.end()
  })

  const html =
    '<link rel="icon" href="/favicon.ico" type="image/x-icon" sizes="120x116">'
  const metascraper = createMetascraper()
  const metadata = await metascraper({ url, html })
  t.is(metadata.logo, `${url}favicon.ico`)
})

test("favicon.png detected in HTML markup can't be random content-type", async t => {
  const url = await runServer(t, async ({ res }) => {
    res.setHeader('content-type', 'image/svg+xml')
    res.end('<svg></svg>')
  })

  const html =
    '<link rel="icon" href="/favicon.png" type="image/x-icon" sizes="120x116">'
  const metascraper = createMetascraper({ google: false })
  const metadata = await metascraper({ url, html })
  t.is(metadata.logo, null)
})

test('favicon.png detected in HTML markup can be `image/png` content-type', async t => {
  const url = await runServer(t, async ({ res }) => {
    res.setHeader('content-type', 'image/png')
    res.end()
  })

  const html =
    '<link rel="icon" href="/favicon.png" type="image/x-icon" sizes="120x116">'
  const metascraper = createMetascraper()
  const metadata = await metascraper({ url, html })
  t.is(metadata.logo, `${url}favicon.png`)
})

test('msapplication meta selectors reuse the meta search', async t => {
  const url = await runImageServer(t)
  const searches = []
  let dom
  await require('metascraper')([
    {
      capture: [
        ({ htmlDom }) => {
          dom = htmlDom
        }
      ]
    }
  ])({
    url,
    html: createHtml([
      '<meta name="msapplication-TileImage" content="assets/eng-e-458x170.png">'
    ])
  })

  const htmlDom = new Proxy(dom, {
    apply (target, thisArg, args) {
      if (typeof args[0] === 'string') searches.push(args[0])
      return Reflect.apply(target, thisArg, args)
    }
  })

  const metascraper = createMetascraper({ favicon: false, google: false })
  const metadata = await metascraper({ url, htmlDom })

  t.is(metadata.logo, `${url}assets/eng-e-458x170.png`)
  t.deepEqual(
    searches.filter(selector => selector.includes('meta')),
    ['meta']
  )
})
