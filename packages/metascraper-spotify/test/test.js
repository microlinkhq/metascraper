'use strict'

const test = require('ava').default

const { test: validator } = require('..')

const { allUrls } = require('./helpers')

test('true', t => {
  allUrls.forEach(url => t.true(validator(url)))
})

test('false', t => {
  ;['https://soundcloud.com/beautybrainsp/beauty-brain-swag-bandicoot'].forEach(
    url => t.false(validator(url))
  )
})

test('true for the spotify.link short host', t => {
  t.true(validator('https://spotify.link/abc'))
})

test('false for a lookalike host on another tld', t => {
  t.false(validator('https://spotify.top/track/4XfokvilxHAOQXfnWD9p0Q'))
})
