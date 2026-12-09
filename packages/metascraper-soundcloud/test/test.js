'use strict'

const test = require('ava').default

const { test: validator } = require('..')

test('true', t => {
  t.true(
    validator(
      'https://soundcloud.com/beautybrainsp/beauty-brain-swag-bandicoot'
    )
  )
})

test('false', t => {
  t.false(validator('https://www.instagram.com/p/CPeC-Eenc8l/'))
})

test('true for a soundcloud subdomain', t => {
  t.true(validator('https://on.soundcloud.com/abc'))
})

test('false for a lookalike host on another tld', t => {
  t.false(validator('https://soundcloud.top/beautybrainsp/beauty-brain-swag'))
})
