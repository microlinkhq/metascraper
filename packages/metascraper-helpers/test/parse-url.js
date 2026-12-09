'use strict'

const test = require('ava').default

const { parseUrl } = require('..')

test('returns the same parse for a repeated url', t => {
  const url = 'https://www.example.co.uk/path'
  t.is(parseUrl(url), parseUrl(url))
  t.is(parseUrl(url).domain, 'example.co.uk')
})

test('keeps at most 1000 urls', t => {
  for (let index = 0; index < 5000; index++) {
    parseUrl(`https://example.com/item/${index}`)
  }
  t.is(parseUrl.cache.size, 1000)
})

test('keeps the most recently used url', t => {
  const hot = 'https://hot.example.com'
  const parsed = parseUrl(hot)
  for (let index = 0; index < 2000; index++) {
    parseUrl(`https://example.com/cold/${index}`)
    parseUrl(hot)
  }
  t.is(parseUrl(hot), parsed)
})
