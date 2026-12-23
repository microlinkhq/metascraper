'use strict'

const test = require('ava').default

const { parseSize } = require('..')

test('parse value properly', t => {
  t.is(parseSize('12x12'), 12)
  t.is(parseSize('12'), 12)
  t.is(parseSize('12x'), 12)
  t.is(parseSize(12), 12)
  t.is(parseSize(''), 0)
  t.is(parseSize(null), 0)
  t.is(parseSize(undefined), 0)
  t.is(parseSize('random'), 0)
  t.is(parseSize(NaN), 0)
  t.is(parseSize('48x48 72x72 512x512'), 512)
  t.is(parseSize('512x512  48x48'), 512)
  t.is(parseSize('any 96x96'), 96)
  t.is(parseSize('16x16 256X256'), 256)
})
