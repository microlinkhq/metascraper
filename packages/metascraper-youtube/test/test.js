'use strict'

const test = require('ava').default

const { test: validator } = require('..')

test('true', t => {
  t.true(validator('https://www.youtube.com/watch?v=hwMkbaS_M_c'))
  t.true(validator('https://www.youtube.com/watch?v=GDRd-BFTYIg'))
  t.true(validator('https://www.youtube.com/channel/UCzcRQ3vRNr6fJ1A9rqFn7QA'))
  t.true(validator('https://www.youtube.com/watch?v=rXyKq7izYCQ'))
})
test('false', t => {
  t.false(validator('https://microlink.io'))
  t.false(validator('https://kikobeats.com'))
})

test('true for every YouTube-owned host', t => {
  t.true(validator('https://youtu.be/hwMkbaS_M_c'))
  t.true(validator('https://www.youtube-nocookie.com/embed/hwMkbaS_M_c'))
  t.true(validator('https://www.youtubekids.com/watch?v=hwMkbaS_M_c'))
  t.true(validator('https://youtube.googleapis.com/v/hwMkbaS_M_c'))
  t.true(validator('https://i.ytimg.com/vi/hwMkbaS_M_c/hqdefault.jpg'))
})

test('false for a url that only mentions youtube', t => {
  t.false(validator('https://www.theverge.com/2024/youtube-premium-price'))
})

test('false for a youtube subdomain of another site', t => {
  t.false(validator('https://youtube.evil.com/watch?v=abc'))
})
