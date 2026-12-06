'use strict'

const test = require('ava').default

const { test: validator } = require('..')

test('true', t => {
  t.true(validator('https://www.amazon.com/gp/product/B0057OC5O8/'))
  t.true(validator('https://amazon.com/dp/B0123456789'))
  t.true(validator('https://www.amazon.co.uk/dp/1849757097'))
  t.true(validator('https://amazon.es/dp/B01MUGXRT9'))
  t.true(validator('https://www.amazon.de/dp/B0123456789'))
  t.true(validator('https://amazon.fr/dp/B0123456789'))
  t.true(validator('https://www.amazon.it/dp/B0123456789'))
  t.true(validator('https://amzn.to/abc123'))
  t.true(validator('https://a.co/abc123'))
  t.true(validator('https://www.amazon.com.be/-/en/dp/B0G5GVX8VK'))
  t.true(validator('https://www.amazon.com.tr/dp/B0123456789'))
  t.true(validator('https://www.amazon.ae/dp/B0CRTYZG5C'))
  t.true(validator('https://www.amazon.sa/dp/B0123456789'))
  t.true(validator('https://www.a.co/d/abc123'))
  t.true(validator('https://amzn.eu/d/abc123'))
  t.true(validator('https://amzn.asia/d/abc123'))
  t.true(validator('https://amzn.com/dp/B0123456789'))
  t.true(validator('https://amzn.in/d/abc123'))
  for (const suffix of [
    'ca',
    'cn',
    'co.jp',
    'co.za',
    'com.au',
    'com.br',
    'com.mx',
    'eg',
    'ie',
    'in',
    'nl',
    'pl',
    'se',
    'sg'
  ]) {
    t.true(validator(`https://www.amazon.${suffix}/dp/B0123456789`), suffix)
  }
})

test('false', t => {
  t.false(
    validator(
      'https://soundcloud.com/beautybrainsp/beauty-brain-swag-bandicoot'
    )
  )
  t.false(validator('https://www.facebook.com/username/'))
  t.false(validator('https://twitter.com/username/'))
  t.false(validator('https://www.youtube.com/watch?v=123'))
  t.false(validator('https://example.com'))
  // Hosts that merely contain "a.co" or "amazon" as a substring must not match
  t.false(validator('https://www.rangemedia.co/some-post'))
  t.false(validator('https://formula.co/post'))
  t.false(validator('https://asitea.co/x'))
  t.false(validator('https://asitea.com/x'))
  t.false(validator('https://notamazon.com/x'))
  t.false(validator('https://amazon-fake.com/x'))
  // Subdomain spoofs where the registrable domain is the attacker's
  t.false(validator('https://amazon.evil.com/x'))
  t.false(validator('https://amzn.evil.com/x'))
  t.false(validator('https://amazon.com.evil.org/x'))
  t.false(validator('https://amazon.com.de/x'))
  t.false(validator('https://amazon.co.evil/x'))
  t.false(validator('https://amazon.com.example/x'))
  t.false(validator('https://www.amazon.example/x'))
  t.false(validator('https://co.uk/x'))
})

test('false for a value without a hostname', t => {
  t.false(validator('not a url'))
  t.false(validator('file:///amazon.com'))
})
