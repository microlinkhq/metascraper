'use strict'

const test = require('ava').default

const { isUrl } = require('../..')

test('true', t => {
  t.true(isUrl('https://example.com/foo'))
  t.true(isUrl('https://en.wikipedia.org/wiki/MBK_(Scooter_manufacturer)'))
  t.true(isUrl("https://example.com/L'alcazar/index.html"))
  t.true(isUrl("https://example.com/image.jpg#it's"))
})
test('false', t => {
  t.false(isUrl('/foo'))
  t.false(isUrl('data:image/svg+xml,%'))
  t.false(isUrl('https://example.com/a b'))
  t.false(isUrl('https://example.com/a"b'))
  t.false(isUrl("'https://example.com'"))
})
