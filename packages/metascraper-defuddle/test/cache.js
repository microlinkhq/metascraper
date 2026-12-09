'use strict'

// Isolated in its own file: the extractor memoizes a single result keyed by its
// arguments, so a colliding call from another concurrent test would mask the
// behaviour under test. A dedicated process keeps these two calls deterministic.
const test = require('ava').default
const path = require('path')
const fs = require('fs')
const { load } = require('cheerio')

const metascraperDefuddle = require('metascraper-defuddle')

test('re-extracts when options differ for the same html', async t => {
  const url = 'https://example.com/article'
  const html = fs.readFileSync(
    path.resolve(__dirname, 'fixtures/article.html'),
    'utf-8'
  )

  const calls = []
  await metascraperDefuddle.defuddleExtract(url, html, {
    preprocess: () => calls.push('first')
  })
  await metascraperDefuddle.defuddleExtract(url, html, {
    preprocess: () => calls.push('second')
  })

  t.deepEqual(calls, ['first', 'second'])
})

test('interleaved scrapes extract each page once', async t => {
  let extractions = 0
  const rules = metascraperDefuddle({ preprocess: () => extractions++ })
  const pages = [0, 1, 2, 3].map(index => ({
    url: `https://example.com/${index}`,
    htmlDom: load(
      `<html><head><title>Page ${index}</title></head><body><article><p>${`Paragraph ${index} of example text. `.repeat(
        20
      )}</p></article></body></html>`
    )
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
  t.is(extractions, pages.length)
})

test('the same document at another url extracts again', async t => {
  const rules = metascraperDefuddle()
  const htmlDom = load(
    `<html><head><title>Shared</title></head><body><article><p>${'Body text for the article. '.repeat(
      20
    )}</p></article></body></html>`
  )
  const publishers = []
  for (const url of [
    'https://one.example/article',
    'https://two.example/article',
    'https://one.example/article'
  ]) {
    publishers.push(await rules.publisher({ htmlDom, url }))
  }

  t.deepEqual(publishers, ['one.example', 'two.example', 'one.example'])
})
