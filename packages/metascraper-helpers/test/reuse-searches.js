'use strict'

const test = require('ava').default
const { load } = require('cheerio')

const { $meta, $withinItemprop, $withinMeta, reuseSearches } = require('..')

const HTML = `
  <meta name="title" content="first">
  <meta property="OG:Title" content="open graph">
  <div itemprop="author"><span itemprop="name">Ada</span></div>
  <time itemprop="datePublished" datetime="2026-01-01"></time>
  <svg><meta name="title" content="nested"></svg>
`

const countSearches = $ => {
  const searches = []
  const counted = new Proxy($, {
    apply (target, thisArg, args) {
      if (typeof args[0] === 'string') searches.push(args[0])
      return Reflect.apply(target, thisArg, args)
    }
  })
  return { $: counted, searches }
}

test('meta tags are searched once however many are read', async t => {
  const { $, searches } = countSearches(load(HTML))

  const values = await reuseSearches($, () => [
    $meta('title')($),
    $meta('og:title')($),
    $meta('missing')($)
  ])

  t.deepEqual(values, ['first', 'open graph', undefined])
  t.is(searches.length, 1)
})

test('itemprop elements are searched once however many are read', async t => {
  const { $, searches } = countSearches(load(HTML))

  const values = await reuseSearches($, () => [
    $withinItemprop($, '[itemprop="author"] [itemprop="name"]').text(),
    $withinItemprop($, 'time[itemprop*="date" i]').attr('datetime')
  ])

  t.deepEqual(values, ['Ada', '2026-01-01'])
  t.is(searches.length, 1)
})

test('a tag added after the extraction is found', async t => {
  const $ = load('<p>empty</p>')

  await reuseSearches($, () => $meta('title')($))
  $('head').append('<meta name="title" content="added">')

  t.is($meta('title')($), 'added')
  t.is(await reuseSearches($, () => $meta('title')($)), 'added')
})

test('a failed extraction does not leave its searches behind', async t => {
  const $ = load('<p>empty</p>')

  await t.throwsAsync(
    reuseSearches($, () => {
      $meta('title')($)
      throw new Error('failed')
    }),
    { message: 'failed' }
  )
  $('head').append('<meta name="title" content="added">')

  t.is($meta('title')($), 'added')
})

test('an extraction that ends keeps the searches of one still running', async t => {
  const { $, searches } = countSearches(load(HTML))
  let finishFirst
  const first = reuseSearches(
    $,
    () => new Promise(resolve => (finishFirst = resolve))
  )

  await reuseSearches($, async () => {
    $meta('title')($)
    finishFirst()
    await first
    $meta('og:title')($)
  })

  t.is(searches.length, 1)
})

test('two documents never share a search', async t => {
  const one = load('<meta name="title" content="one">')
  const two = load('<meta name="title" content="two">')

  const values = await reuseSearches(one, () =>
    reuseSearches(two, () => [$meta('title')(one), $meta('title')(two)])
  )

  t.deepEqual(values, ['one', 'two'])
})

test('a selector matches the same elements with and without reuse', async t => {
  const $ = load(HTML)
  const find = () =>
    [
      $withinMeta($, 'meta[name="TITLE" i], meta[property="og:title" i]'),
      $withinItemprop($, '[itemprop="author"] [itemprop="name"]')
    ].map(elements => elements.toArray())

  t.deepEqual(await reuseSearches($, find), find())
  t.deepEqual(find()[0], $('meta').toArray())
})
