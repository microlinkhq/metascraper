'use strict'

const test = require('ava').default
const { load } = require('cheerio')

const { readability } = require('..')

const URL_ = 'https://example.com/a/page'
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
    const result = await readability(URL_, toPage({ head }))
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
    const result = await readability(URL_, toPage({ head }))
    t.deepEqual(hrefsOf(result), [`${base}rel`, `${base}#frag`])
  })
}

test('fragment links stay local on a url that needs normalizing', async t => {
  const result = await readability('HTTPS://Example.com', toPage())
  t.deepEqual(hrefsOf(result), ['https://example.com/rel', '#frag'])
})

test('fragment links stay local with an empty base and a url hash', async t => {
  const result = await readability(
    `${URL_}#top`,
    toPage({ head: '<base href="">' })
  )
  t.deepEqual(hrefsOf(result), ['https://example.com/a/rel', '#frag'])
})

test('a base naming the page matches a url that needs normalizing', async t => {
  const result = await readability(
    'HTTPS://Example.com/a/page',
    toPage({ head: `<base href="${URL_}">` })
  )
  t.deepEqual(hrefsOf(result), ['https://example.com/a/rel', '#frag'])
})

test('an invalid url rejects', async t => {
  await t.throwsAsync(readability('not a url', toPage()), {
    code: 'ERR_INVALID_URL'
  })
})

for (const tag of ['iframe', 'noembed', 'noframes', 'template']) {
  test(`<${tag}> contents are not read`, async t => {
    const inert = `<${tag}><html lang="xx"><div><p>${'Inert words, many of them. '.repeat(
      100
    )}</p></div></html></${tag}>`
    const result = await readability(
      URL_,
      toPage({ body: `${ARTICLE}${inert}` })
    )
    t.is(result.lang, 'en-US')
    t.false(result.textContent.includes('Inert words'))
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
    const result = await readability(URL_, html)
    t.true(result.textContent.includes('enough text to count'))
    if (html.includes('Whole Page')) t.is(result.title, 'Whole Page')
  })
}

for (const html of ['', '<!-- comment -->', '<!DOCTYPE html>']) {
  test(`resolves to null for ${JSON.stringify(html)}`, async t => {
    t.is(await readability(URL_, html), null)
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
    const description = await rules.description({ htmlDom, url: URL_ })
    t.true(description.startsWith('An article paragraph'))
    const title = await rules.title({ htmlDom, url: URL_ })
    if (htmlDom('title').length > 0) t.is(title, 'Whole Page')
  })
}
