'use strict'

const test = require('ava').default
const { load } = require('cheerio')

const { readability } = require('..')
const toInertHtml = require('../src/inert-html')

const PAGE_URL = 'https://example.com/a/page'
const TEXT =
  'An article paragraph with enough text to count, and more. '.repeat(20)
const LINKS = '<a href="rel">relative</a> <a href="#frag">fragment</a>'
const ARTICLE = `<article><p>${TEXT}${LINKS}</p></article>`

const toPage = ({ head = '', body = ARTICLE } = {}) =>
  `<html lang="en-US"><head><title>Whole Page</title>${head}</head><body>${body}</body></html>`

const hrefsOf = ({ content }) =>
  [...content.matchAll(/href="([^"]*)"/g)].map(([, href]) => href)

const UNRESOLVABLE_OR_ABSENT = {
  'no base': '',
  'a base without href': '<base target="_blank">',
  'an empty base href': '<base href="">',
  'an invalid base href': '<base href="http://[bad">',
  'a base inside a template': '<template><base href="/inert/"></template>'
}

for (const [name, head] of Object.entries(UNRESOLVABLE_OR_ABSENT)) {
  test(`links resolve against the page url with ${name}`, async t => {
    const result = await readability(PAGE_URL, toPage({ head }))
    t.deepEqual(hrefsOf(result), ['https://example.com/a/rel', '#frag'])
  })
}

const BASES = {
  '<base href="/sub/">': 'https://example.com/sub/',
  '<base href="sub/">': 'https://example.com/a/sub/',
  '<base href="//cdn.example.org/">': 'https://cdn.example.org/',
  '<base target="_blank"><base href="/two/">': 'https://example.com/two/'
}

for (const [head, base] of Object.entries(BASES)) {
  test(`links resolve against ${head}`, async t => {
    const result = await readability(PAGE_URL, toPage({ head }))
    t.deepEqual(hrefsOf(result), [`${base}rel`, `${base}#frag`])
  })
}

test('fragment links stay local on a url that needs normalizing', async t => {
  const result = await readability('HTTPS://Example.com', toPage())
  t.deepEqual(hrefsOf(result), ['https://example.com/rel', '#frag'])
})

test('fragment links stay local with an empty base and a url hash', async t => {
  const result = await readability(
    `${PAGE_URL}#top`,
    toPage({ head: '<base href="">' })
  )
  t.deepEqual(hrefsOf(result), ['https://example.com/a/rel', '#frag'])
})

test('a base naming the page matches a url that needs normalizing', async t => {
  const result = await readability(
    'HTTPS://Example.com/a/page',
    toPage({ head: `<base href="${PAGE_URL}">` })
  )
  t.deepEqual(hrefsOf(result), ['https://example.com/a/rel', '#frag'])
})

test('an invalid url rejects', async t => {
  await t.throwsAsync(readability('not a url', toPage()), {
    code: 'ERR_INVALID_URL'
  })
})

const INERT_TAGS = [
  'iframe',
  'noembed',
  'noframes',
  'xmp',
  'plaintext',
  'template'
]

for (const tag of INERT_TAGS) {
  test(`<${tag}> contents are not read`, async t => {
    const inert = `<${tag}><html lang="xx"><div><p>${'Inert words, many of them. '.repeat(
      100
    )}</p></div></html></${tag}>`
    const result = await readability(
      PAGE_URL,
      toPage({ body: `${ARTICLE}${inert}` })
    )
    t.is(result.lang, 'en-US')
    t.false(result.textContent.includes('Inert words'))
  })
}

const STRAY_END_TAGS = '</p></article></div></body></html>'
const AFTER = `<p>Words after the embed. ${TEXT}</p>`

for (const tag of [
  'iframe',
  'noembed',
  'noframes',
  'noscript',
  'xmp',
  'plaintext'
]) {
  test(`stray end tags inside <${tag}> keep the rest of the article`, async t => {
    const body = `<div><article><p>${TEXT}</p><${tag}>${STRAY_END_TAGS}</${tag}>${AFTER}</article></div>`
    const result = await readability(PAGE_URL, toPage({ body }))
    if (tag !== 'plaintext') {
      t.true(result.textContent.includes('Words after the embed'))
    }
    t.false(result.textContent.includes('</body>'))
    t.is(result.lang, 'en-US')
  })
}

test('lazy images inside <noscript> are still unwrapped', async t => {
  const body = `<article><p>${TEXT}</p><figure><img src="data:image/gif;base64,R0lGODlhAQABAAAAACw="><noscript><img src="real.jpg"></noscript></figure></article>`
  const { content } = await readability(PAGE_URL, toPage({ body }))
  t.true(content.includes('src="https://example.com/a/real.jpg"'))
})

test('stray end tags nested inside <noscript> keep the rest of the article', async t => {
  const body = `<div><article><p>${TEXT}</p><noscript><iframe>${STRAY_END_TAGS}</iframe></noscript>${AFTER}</article></div>`
  const result = await readability(PAGE_URL, toPage({ body }))
  t.true(result.textContent.includes('Words after the embed'))
})

test('a self closing iframe in an xml mode htmlDom removes nothing', async t => {
  const htmlDom = load(
    `<html><head><title>T</title></head><body><article><iframe/>${ARTICLE}<iframe>embedded</iframe></article></body></html>`,
    { xml: true }
  )
  const description = await require('..')().description({
    htmlDom,
    url: PAGE_URL
  })
  t.true(description.startsWith('An article paragraph'))
})

const SELF_CLOSING_DOCUMENTS = {
  'an xml mode htmlDom without head': `<html><title>T</title><body><iframe/>${ARTICLE}<iframe>embedded</iframe></body></html>`,
  'a whole xml mode htmlDom': `<html><head><title>T</title></head><body><iframe src="a>b"/>${ARTICLE}</body></html>`
}

const XML_UNESCAPED_ELEMENTS = [
  'script',
  'style',
  'xmp',
  'iframe',
  'noembed',
  'noframes',
  'plaintext',
  'noscript'
]

for (const tag of XML_UNESCAPED_ELEMENTS) {
  test(`xml mode <${tag}> text stays inside its element`, async t => {
    const htmlDom = load(
      `<html><head><title>T</title></head><body><${tag}>&lt;/${tag}&gt;&lt;plaintext&gt;</${tag}>${ARTICLE}</body></html>`,
      { xml: true }
    )
    const description = await require('..')().description({
      htmlDom,
      url: PAGE_URL
    })
    t.true(description?.startsWith('An article paragraph'))
  })
}

for (const tag of ['PLAINTEXT', 'PlainText']) {
  test(`xml mode <${tag}> does not swallow the article`, async t => {
    const htmlDom = load(
      `<html><head><title>T</title></head><body><${tag}>ignored</${tag}>${ARTICLE}</body></html>`,
      { xml: true }
    )
    const description = await require('..')().description({
      htmlDom,
      url: PAGE_URL
    })
    t.true(description?.startsWith('An article paragraph'))
  })
}

test.serial(
  'many sibling plaintext elements are handled in linear time',
  async t => {
    const htmlDom = load(
      `<html><head><title>T</title></head><body>${ARTICLE}${'<PLAINTEXT>x</PLAINTEXT>'.repeat(
        60000
      )}</body></html>`,
      { xml: true }
    )
    const start = Date.now()
    await require('..')().description({ htmlDom, url: PAGE_URL })
    t.true(Date.now() - start < 5000)
  }
)

test.serial('nested raw text elements are escaped in one walk', async t => {
  const depth = 1000
  const htmlDom = load(
    `<html><head><title>T</title></head><body>${ARTICLE}${'<noscript>'.repeat(
      depth
    )}${'x'.repeat(2000000)}${'</noscript>'.repeat(depth)}</body></html>`,
    { xml: true }
  )
  const start = Date.now()
  await require('..')().description({ htmlDom, url: PAGE_URL })
  t.true(Date.now() - start < 3000)
})

const XML_OPAQUE_NODES = {
  'a CDATA section': '<![CDATA[x><plaintext>]]>',
  'a comment': '<!-- x --!><plaintext> -->',
  'a processing instruction': '<?pi <plaintext ?>'
}

for (const [name, node] of Object.entries(XML_OPAQUE_NODES)) {
  for (const head of ['', '<head></head>']) {
    test(`xml mode ${name} does not leak markup, head: '${head}'`, async t => {
      const htmlDom = load(
        `<html>${head}<body><PLAINTEXT>${node}</PLAINTEXT><div>${node}</div>${ARTICLE}</body></html>`,
        { xml: true }
      )
      const description = await require('..')().description({
        htmlDom,
        url: PAGE_URL
      })
      t.true(description?.startsWith('An article paragraph'))
    })
  }
}

test('xml mode CDATA text is still read', async t => {
  const htmlDom = load(
    `<html><head><title>T</title></head><body><article><p><![CDATA[${TEXT}]]></p></article></body></html>`,
    { xml: true }
  )
  const description = await require('..')().description({
    htmlDom,
    url: PAGE_URL
  })
  t.true(description?.startsWith('An article paragraph'))
})

const XML_SCRIPTS = {
  'escaped text': json => json.replaceAll('<', '&lt;'),
  'a CDATA section': json => `<![CDATA[${json}]]>`
}

for (const [name, toScriptBody] of Object.entries(XML_SCRIPTS)) {
  test(`xml mode script with ${name} holding end tags stays a script`, async t => {
    const headline = 'A </script><p>Leaked words</p> <!--<script> tale'
    const json = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline
    })
    const htmlDom = load(
      `<html><head><script type="application/ld+json">${toScriptBody(
        json
      )}</script></head><body>${ARTICLE}</body></html>`,
      { xml: true }
    )
    const rules = require('..')()
    t.is(await rules.title({ htmlDom, url: PAGE_URL }), headline)
    t.is(htmlDom('script').text(), json)
  })
}

for (const options of [{ xml: true }, { xml: {} }, { xmlMode: true }]) {
  test(`rules expand self closed tags with ${JSON.stringify(
    options
  )}`, async t => {
    const html = `<html><head><title>T</title></head><body><template/>${ARTICLE}</body></html>`
    const description = await require('..')().description({
      htmlDom: load(html, options),
      url: PAGE_URL
    })
    t.true(description?.startsWith('An article paragraph'))
  })
}

for (const [name, html] of Object.entries(SELF_CLOSING_DOCUMENTS)) {
  test(`rules read past a self closed iframe in ${name}`, async t => {
    const description = await require('..')().description({
      htmlDom: load(html, { xml: true }),
      url: PAGE_URL
    })
    t.true(description?.startsWith('An article paragraph'))
  })
}

for (const tag of ['iframe', 'script', 'textarea', 'title']) {
  test(`a self closed <${tag}> in raw html keeps its contents inert`, async t => {
    const body = `<article><p>${TEXT}</p><${tag} hidden/><p>Leaked words</p></${tag}></article>`
    const result = await readability(PAGE_URL, toPage({ body }))
    t.false(result.content.includes('<p>Leaked words</p>'))
  })
}

const toNoscriptPage = content =>
  toPage({ body: `${ARTICLE}<noscript>${content}</noscript>` })

test('deeply nested <noscript> does not exhaust the stack', async t => {
  const html = toNoscriptPage(`${'<noscript>'.repeat(5000)}x`)
  const result = await readability(PAGE_URL, html)
  t.true(result.textContent.includes('enough text to count'))
})

test('deeply nested elements inside <noscript> do not reject', async t => {
  const html = toNoscriptPage(`${'<div>'.repeat(10000)}x`)
  const result = await readability(PAGE_URL, html)
  t.true(result.textContent.includes('enough text to count'))
})

for (const tag of ['iframe:widget', 'iframe.widget', 'script:widget']) {
  test(`<${tag}> is not treated as raw text`, async t => {
    const name = tag.split(/[:.]/)[0]
    const body = `<div><${tag}><article><p>${TEXT}</p></article></${tag}><${name}></${name}></div>`
    const result = await readability(PAGE_URL, toPage({ body }))
    t.true(result?.textContent.includes('enough text to count'))
  })
}

test('text after <plaintext> is dropped in linear time', async t => {
  const html = toPage({
    body: `${ARTICLE}<plaintext></plaintext>${'<script>'.repeat(100000)}`
  })
  const start = Date.now()
  await readability(PAGE_URL, html)
  t.true(Date.now() - start < 3000)
})

const UNTERMINATED = ['<script>', '<style>', '<iframe>', '<a "', '<!--']

for (const opener of UNTERMINATED) {
  test.serial(`unterminated ${opener} scans in linear time`, t => {
    const escaped = '<script><!--<script></script>'
    const html = `${escaped}${opener.repeat(100000)}`
    const start = Date.now()
    toInertHtml(html)
    t.true(Date.now() - start < 1000)
  })
}

const LOOKALIKES = {
  'an attribute value': '<div data-embed="<iframe>">lookalike</div>',
  'a comment': '<!-- a > <iframe> -->',
  'a script': '<script>const tag = "<iframe>"</script>',
  'a style': '<style>.a::after { content: "<iframe>" }</style>',
  'a custom element': '<iframe-like></iframe-like>'
}

for (const [name, lookalike] of Object.entries(LOOKALIKES)) {
  test(`an iframe lookalike in ${name} removes nothing`, async t => {
    const body = `<article><p>${TEXT}</p>${lookalike}${AFTER}<iframe></iframe></article>`
    const result = await readability(PAGE_URL, toPage({ body }))
    t.true(result.textContent.includes('Words after the embed'))
  })
}

const PARTIAL_DOCUMENTS = {
  'a fragment': ARTICLE,
  'bare text': TEXT,
  'a page without head': `<html><title>Whole Page</title><body>${ARTICLE}</body></html>`,
  'a page without body': `<html><head><title>Whole Page</title></head>${ARTICLE}</html>`,
  'content after </html>': `<html><head><title>Whole Page</title></head></html>${ARTICLE}`,
  'uppercase markup': `<HTML><HEAD><META PROPERTY="og:title" CONTENT="Whole Page"></HEAD><BODY>${ARTICLE}</BODY></HTML>`
}

for (const [name, html] of Object.entries(PARTIAL_DOCUMENTS)) {
  test(`reads ${name}`, async t => {
    const result = await readability(PAGE_URL, html)
    t.true(result.textContent.includes('enough text to count'))
    if (html.includes('Whole Page')) t.is(result.title, 'Whole Page')
  })
}

for (const html of ['', '<!-- comment -->', '<!DOCTYPE html>']) {
  test(`resolves to null for ${JSON.stringify(html)}`, async t => {
    t.is(await readability(PAGE_URL, html), null)
  })
}

const FRAGMENT_MODE_DOCUMENTS = {
  'a fragment mode htmlDom': () => load(ARTICLE, null, false),
  'an xml mode htmlDom without head': () =>
    load(`<html><title>Whole Page</title><body>${ARTICLE}</body></html>`, {
      xml: true
    })
}

for (const [name, toHtmlDom] of Object.entries(FRAGMENT_MODE_DOCUMENTS)) {
  test(`rules read ${name}`, async t => {
    const htmlDom = toHtmlDom()
    const rules = require('..')()
    const description = await rules.description({ htmlDom, url: PAGE_URL })
    t.true(description.startsWith('An article paragraph'))
    const title = await rules.title({ htmlDom, url: PAGE_URL })
    if (htmlDom('title').length > 0) t.is(title, 'Whole Page')
  })
}
