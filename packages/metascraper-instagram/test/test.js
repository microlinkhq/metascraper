'use strict'

const test = require('ava').default

const { test: validator } = require('..')

test('true', t => {
  t.true(validator('https://www.instagram.com/p/CPeC-Eenc8l/'))
})

test('false', t => {
  t.false(
    validator(
      'https://soundcloud.com/beautybrainsp/beauty-brain-swag-bandicoot'
    )
  )
})

test('false for a lookalike host on another tld', t => {
  t.false(validator('https://instagram.xyz/p/CPeC-Eenc8l/'))
})
