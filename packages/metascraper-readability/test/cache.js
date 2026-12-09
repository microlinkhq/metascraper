'use strict'

const test = require('ava').default
const { Readability } = require('@mozilla/readability')
const { load } = require('cheerio')

const createMetascraper = opts =>
  require('metascraper')([require('metascraper-readability')(opts)])

const { readability } = require('metascraper-readability')

const toHtml = index => `<html><head><title>Page ${index}</title></head>
<body><article><p>${`Paragraph ${index} of example text for reading. `.repeat(
  20
)}</p></article></body></html>`

const JSONLD_PAGE = `<html><head><title>Html Title</title>
<script type="application/ld+json">{"@context":"https://schema.org","@type":"Article","headline":"JsonLd Headline"}</script>
</head><body><article><p>${'Body text for the article. '.repeat(
  20
)}</p></article></body></html>`

test.serial('different options for the same page read again', async t => {
  const url = 'https://example.com/options'
  const withoutJsonLd = await readability(url, JSONLD_PAGE, {
    disableJSONLD: true
  })
  const withJsonLd = await readability(url, JSONLD_PAGE)
  t.is(withoutJsonLd.title, 'Html Title')
  t.is(withJsonLd.title, 'JsonLd Headline')

  const first = await createMetascraper({
    readabilityOpts: { disableJSONLD: true }
  })({ url, html: JSONLD_PAGE })
  const second = await createMetascraper()({ url, html: JSONLD_PAGE })
  t.is(first.title, 'Html Title')
  t.is(second.title, 'JsonLd Headline')
})

test.serial('the same page at another url reads again', async t => {
  const html = `<html><head><title>Linked</title></head><body><article><p>${'Body text for the article. '.repeat(
    20
  )}<a href="/next">next</a></p></article></body></html>`
  const first = await readability('https://a.example/post', html)
  const second = await readability('https://b.example/post', html)
  t.true(first.content.includes('href="https://a.example/next"'))
  t.true(second.content.includes('href="https://b.example/next"'))
})

const countParses = t => {
  const parse = Readability.prototype.parse
  const counter = { parses: 0 }
  Readability.prototype.parse = function (...args) {
    counter.parses++
    return parse.apply(this, args)
  }
  t.teardown(() => {
    Readability.prototype.parse = parse
  })
  return counter
}

test.serial('interleaved scrapes parse each page once', async t => {
  const counter = countParses(t)
  const rules = require('metascraper-readability')()
  const pages = [0, 1, 2, 3].map(index => ({
    url: `https://example.com/${index}`,
    htmlDom: load(toHtml(index))
  }))
  const titles = await Promise.all(
    ['author', 'description', 'title'].flatMap(propName =>
      pages.map(page => rules[propName](page))
    )
  )

  t.deepEqual(
    titles.slice(-pages.length),
    pages.map((_, index) => `Page ${index}`)
  )
  t.is(counter.parses, pages.length)
})

test.serial('the same document at another url parses again', async t => {
  const counter = countParses(t)
  const rules = require('metascraper-readability')()
  const htmlDom = load(toHtml('shared'))
  for (const url of [
    'https://one.example/post',
    'https://two.example/post',
    'https://one.example/post',
    'https://two.example/post'
  ]) {
    t.is(await rules.title({ htmlDom, url }), 'Page shared')
  }

  t.is(counter.parses, 2)
})
