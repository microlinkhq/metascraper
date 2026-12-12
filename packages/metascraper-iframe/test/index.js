'use strict'

const CacheableLookup = require('cacheable-lookup')
const { readFile } = require('fs/promises')
const { resolve } = require('path')
const test = require('ava').default
const { load } = require('cheerio')

const createMetascraperIframe = require('..')

const { commonProviders } = require('./helpers')

const createMetascraper = (...args) =>
  require('metascraper')([createMetascraperIframe(...args)])

test('provide `gotOpts`', async t => {
  const dnsCache = new CacheableLookup()
  const html = await readFile(resolve(__dirname, 'fixtures/genially.html'))
  const url = 'https://view.genially.com/5dc53cfa759d2a0f4c7db5f4'
  const metascraper = createMetascraper({ gotOpts: { dnsCache } })

  const metadataOne = await metascraper({
    url,
    html,
    iframe: { maxWidth: 350 }
  })
  t.truthy(metadataOne.iframe)

  t.is(dnsCache._cache.size, 1)

  const metadataTwo = await metascraper({
    url,
    html,
    iframe: { maxWidth: 500 }
  })

  t.truthy(metadataTwo.iframe)
  t.is(dnsCache._cache.size, 1)
})

test('provide `iframe`', async t => {
  const url = 'https://vimeo.com/135373919'
  const metascraper = createMetascraper()
  const metadata = await metascraper({ url, iframe: { maxWidth: 350 } })
  t.true(metadata.iframe.includes('width="350"'))
})

commonProviders.forEach(url => {
  test(url, async t => {
    const metascraper = createMetascraper([createMetascraperIframe()])
    const metadata = await metascraper({ url })
    t.truthy(metadata.iframe)
  })
})

test('get iframe from html (Genially)', async t => {
  const html = await readFile(resolve(__dirname, 'fixtures/genially.html'))
  const url = 'https://view.genially.com/5dc53cfa759d2a0f4c7db5f4'
  const rules = [createMetascraperIframe()]
  const metascraper = createMetascraper(rules)
  const metadata = await metascraper({ url, html })
  t.truthy(metadata.iframe)
})

test('get iframefrom html (YouTube)', async t => {
  const html = await readFile(resolve(__dirname, 'fixtures/youtube.html'))
  const url = 'https://www.youtube.com/watch?v=fJ9rUzIMcZQ'
  const rules = [createMetascraperIframe()]
  const metascraper = createMetascraper(rules)
  const metadata = await metascraper({ url, html })
  t.truthy(metadata.iframe)
})

test('get iframe from twitter player', async t => {
  const htmlWithDimensions = await readFile(
    resolve(__dirname, 'fixtures/indiehacker-with-dimensions.html')
  )

  const html = await readFile(resolve(__dirname, 'fixtures/indiehacker.html'))

  const url = 'https://share.transistor.fm/s/ddad295d'
  const rules = [createMetascraperIframe()]
  const metascraper = createMetascraper(rules)

  const iframe = (html, opts) =>
    metascraper({ url, html, iframe: opts }).then(data => data.iframe)

  t.is(
    await iframe(html, { maxWidth: 350 }),
    '<iframe src="https://share.transistor.fm/e/ddad295d" frameborder="0" scrolling="no" maxWidth="350"></iframe>'
  )
  t.is(
    await iframe(htmlWithDimensions, { maxWidth: 350 }),
    '<iframe src="https://share.transistor.fm/e/ddad295d" frameborder="0" scrolling="no" width="500" height="180" maxWidth="350"></iframe>'
  )
  t.is(
    await iframe(htmlWithDimensions, { maxWidth: 350, width: 100 }),
    '<iframe src="https://share.transistor.fm/e/ddad295d" frameborder="0" scrolling="no" width="100" height="180" maxWidth="350"></iframe>'
  )
})

test('an unresolvable oEmbed href falls back to twitter player', async t => {
  const html = `
    <link type="application/json+oembed" href="javascript:void(0)">
    <meta name="twitter:player" content="https://player.example.com/embed/1">
  `
  const metascraper = createMetascraper()
  const metadata = await metascraper({ url: 'https://example.com', html })
  t.is(
    metadata.iframe,
    '<iframe src="https://player.example.com/embed/1" frameborder="0" scrolling="no" ></iframe>'
  )
})

test('a relative twitter player resolves against the page url', async t => {
  const html = '<meta name="twitter:player" content="player/1">'
  const metascraper = createMetascraper()
  const metadata = await metascraper({ url: 'https://example.com/a/b', html })
  t.is(
    metadata.iframe,
    '<iframe src="https://example.com/a/player/1" frameborder="0" scrolling="no" ></iframe>'
  )
})

const NON_WEB_PLAYER_URLS = [
  'javascript:alert(1)',
  'data:text/html,<script>alert(1)</script>',
  'data:text/html,a" onload="alert(1)',
  'vbscript:msgbox(1)',
  'file:///etc/passwd',
  'about:blank',
  'blob:https://example.com/1',
  'mailto:hello@example.com'
]

for (const playerUrl of NON_WEB_PLAYER_URLS) {
  test(`a twitter player that is not a web url is not embedded: ${playerUrl}`, async t => {
    const html = `<meta name="twitter:player" content='${playerUrl}'>`
    const metascraper = createMetascraper()
    const metadata = await metascraper({ url: 'https://example.com', html })
    t.is(metadata.iframe, null)
    t.false(createMetascraperIframe.test('https://example.com', load(html)))
  })
}

test('an http twitter player is embedded', async t => {
  const html =
    '<meta name="twitter:player" content="http://player.example.com/e/1">'
  const metascraper = createMetascraper()
  const metadata = await metascraper({ url: 'https://example.com', html })
  t.is(
    metadata.iframe,
    '<iframe src="http://player.example.com/e/1" frameborder="0" scrolling="no" ></iframe>'
  )
})

test('an empty twitter player is not an iframe candidate', async t => {
  const html = '<meta name="twitter:player" content="">'
  t.false(createMetascraperIframe.test('https://example.com', load(html)))
})

test('a quote in a twitter player cannot close the src attribute', async t => {
  const html =
    '<meta name="twitter:player" content=\'https://player.example.com/e/1" onload="alert(1)\'>'
  const metascraper = createMetascraper()
  const metadata = await metascraper({ url: 'https://example.com', html })
  t.is(
    metadata.iframe,
    '<iframe src="https://player.example.com/e/1%22%20onload=%22alert(1)" frameborder="0" scrolling="no" ></iframe>'
  )
})

test('a quote in a twitter player dimension cannot add an attribute', async t => {
  const html = `
    <meta name="twitter:player" content="https://player.example.com/e/1">
    <meta name="twitter:player:width" content='500" onload="alert(1)'>
  `
  const metascraper = createMetascraper()
  const metadata = await metascraper({ url: 'https://example.com', html })
  t.is(
    metadata.iframe,
    '<iframe src="https://player.example.com/e/1" frameborder="0" scrolling="no" width="500&quot; onload=&quot;alert(1)"></iframe>'
  )
})

test('iframe option values render as text and are escaped', async t => {
  const html =
    '<meta name="twitter:player" content="https://player.example.com/e/1">'
  const metascraper = createMetascraper()
  const metadata = await metascraper({
    url: 'https://example.com',
    html,
    iframe: { width: 0, allowfullscreen: true, title: null, name: "<a&b'>" }
  })
  t.is(
    metadata.iframe,
    '<iframe src="https://player.example.com/e/1" frameborder="0" scrolling="no" width="0" allowfullscreen="true" title="null" name="&lt;a&amp;b&#39;&gt;"></iframe>'
  )
})

test('iframe option names that are valid attributes are rendered', async t => {
  const html =
    '<meta name="twitter:player" content="https://player.example.com/e/1">'
  const metascraper = createMetascraper()
  const metadata = await metascraper({
    url: 'https://example.com',
    html,
    iframe: { 'data-id': 1, x_y: 2, 'a.b': 3, 'xml:lang': 'en', w2: 4 }
  })
  t.is(
    metadata.iframe,
    '<iframe src="https://player.example.com/e/1" frameborder="0" scrolling="no" data-id="1" x_y="2" a.b="3" xml:lang="en" w2="4"></iframe>'
  )
})

const INVALID_ATTRIBUTE_NAMES = [
  'x onload',
  'x\tonload',
  'x\nonload',
  'x"y',
  "x'y",
  'x>y',
  'x<y',
  'x/y',
  'x=y',
  '1x',
  ''
]

for (const name of INVALID_ATTRIBUTE_NAMES) {
  test(`an iframe option name that is not a valid attribute is dropped: ${JSON.stringify(
    name
  )}`, async t => {
    const html =
      '<meta name="twitter:player" content="https://player.example.com/e/1">'
    const metascraper = createMetascraper()
    const metadata = await metascraper({
      url: 'https://example.com',
      html,
      iframe: { [name]: 'alert(1)' }
    })
    t.is(
      metadata.iframe,
      '<iframe src="https://player.example.com/e/1" frameborder="0" scrolling="no" ></iframe>'
    )
  })
}

test('an ampersand in a twitter player is escaped so it cannot read as an entity', async t => {
  const html =
    '<meta name="twitter:player" content="https://player.example.com/e/1?a=1&amp;copy;=2#&amp;lt;">'
  const metascraper = createMetascraper()
  const metadata = await metascraper({ url: 'https://example.com', html })
  t.is(
    metadata.iframe,
    '<iframe src="https://player.example.com/e/1?a=1&amp;copy;=2#&amp;lt;" frameborder="0" scrolling="no" ></iframe>'
  )
  t.is(
    load(metadata.iframe)('iframe').attr('src'),
    'https://player.example.com/e/1?a=1&copy;=2#&lt;'
  )
})
