'use strict'

const test = require('ava').default

const metascraperLogo = require('..')

const PAGE_URL = 'https://example.com/a/'

const html = head =>
  `<html><head>${head}</head><body><img itemprop="logo" src="fallback.png"></body></html>`

const ogLogo = content => `<meta property="og:logo" content="${content}">`

const scrape = (opts, head) =>
  require('metascraper')([metascraperLogo(opts)])({
    url: PAGE_URL,
    html: html(head)
  })

const recordingFilter = verdict => {
  const seen = []
  const filter = async url => {
    seen.push(url)
    return verdict(url)
  }
  return { seen, filter }
}

test('a relative og:logo resolves against the page url', async t => {
  const { logo } = await scrape(undefined, ogLogo('logo.png'))
  t.is(logo, 'https://example.com/a/logo.png')
})

test('a filter receives a relative og:logo resolved against the page url', async t => {
  const { seen, filter } = recordingFilter(url => url)
  const { logo } = await scrape({ filter }, ogLogo('logo.png'))
  t.deepEqual(seen, ['https://example.com/a/logo.png'])
  t.is(logo, 'https://example.com/a/logo.png')
})

test('a filter returning true keeps the logo', async t => {
  const { logo } = await scrape(
    { filter: url => url.endsWith('.png') },
    ogLogo('logo.png')
  )
  t.is(logo, 'https://example.com/a/logo.png')
})

test('a filter returning a url replaces the logo', async t => {
  const { logo } = await scrape(
    { filter: async () => 'https://cdn.example.com/kept.png' },
    ogLogo('logo.png')
  )
  t.is(logo, 'https://cdn.example.com/kept.png')
})

for (const verdict of [false, undefined, null, '']) {
  test(`a filter returning ${
    JSON.stringify(verdict) ?? 'undefined'
  } skips to the next candidate`, async t => {
    const { seen, filter } = recordingFilter(url =>
      url.endsWith('fallback.png') ? true : verdict
    )
    const { logo } = await scrape({ filter }, ogLogo('logo.png'))
    t.deepEqual(seen, [
      'https://example.com/a/logo.png',
      'https://example.com/a/fallback.png'
    ])
    t.is(logo, 'https://example.com/a/fallback.png')
  })
}

test('a filter is not called with a candidate that is not a url', async t => {
  const { seen, filter } = recordingFilter(() => true)
  const { logo } = await scrape({ filter }, ogLogo('data:,'))
  t.deepEqual(seen, ['https://example.com/a/fallback.png'])
  t.is(logo, 'https://example.com/a/fallback.png')
})

test('itemprop logo img reuses the itemprop search', async t => {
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
    url: PAGE_URL,
    html: '<div itemprop="logo"><img src="nested.png"></div>'
  })

  const htmlDom = new Proxy(dom, {
    apply (target, thisArg, args) {
      if (typeof args[0] === 'string') searches.push(args[0])
      return Reflect.apply(target, thisArg, args)
    }
  })

  const { logo } = await require('metascraper')([metascraperLogo()])({
    url: PAGE_URL,
    htmlDom
  })

  t.is(logo, 'https://example.com/a/nested.png')
  t.deepEqual(
    searches.filter(selector => selector.includes('itemprop')),
    ['[itemprop]']
  )
})
