'use strict'

const test = require('ava').default

const metascraperLogo = require('..')

const URL = 'https://example.com/a/'

const html = logo => `<html><head><meta property="og:logo" content="${logo}"></head></html>`

const scrape = (opts, logo) =>
  require('metascraper')([metascraperLogo(opts)])({ url: URL, html: html(logo) })

test('a relative og:logo resolves against the page url', async t => {
  const { logo } = await scrape(undefined, 'logo.png')
  t.is(logo, 'https://example.com/a/logo.png')
})

test('a filter receives a relative og:logo resolved against the page url', async t => {
  const seen = []
  const filter = async url => {
    seen.push(url)
    return url
  }
  const { logo } = await scrape({ filter }, 'logo.png')
  t.deepEqual(seen, ['https://example.com/a/logo.png'])
  t.is(logo, 'https://example.com/a/logo.png')
})

test('a filter decides the logo it is given', async t => {
  const { logo } = await scrape({ filter: async () => 'https://cdn.example.com/kept.png' }, 'logo.png')
  t.is(logo, 'https://cdn.example.com/kept.png')
})
