'use strict'

const test = require('ava').default

const { test: validator } = require('..')

test('true for reddit.com', t => {
  t.true(
    validator(
      'https://www.reddit.com/r/node/comments/abc123/parse_json_safely/'
    )
  )
})

test('true for redd.it', t => {
  t.true(validator('https://redd.it/abc123'))
})

test('false', t => {
  t.false(
    validator(
      'https://soundcloud.com/beautybrainsp/beauty-brain-swag-bandicoot'
    )
  )
})

const scrapeImage = async ogImage => {
  const metascraper = require('metascraper')([require('..')()])
  const meta = ogImage ? `<meta property="og:image" content="${ogImage}">` : ''
  const { image } = await metascraper({
    url: 'https://www.reddit.com/r/node/comments/abc123/parse_json_safely/',
    html: `<html><head>${meta}</head></html>`
  })
  return image
}

test('image is served through the microlink image proxy', async t => {
  t.is(
    await scrapeImage('https://preview.redd.it/nodejs.png'),
    'https://s.microlink.io/?c=1&o1=ro&url=https%3A%2F%2Fpreview.redd.it%2Fnodejs.png'
  )
})

test('image keeps the query string of the original image', async t => {
  const parsed = new URL(
    await scrapeImage('https://preview.redd.it/image.jpg?width=640&format=pjpg')
  )
  t.is(
    parsed.searchParams.get('url'),
    'https://preview.redd.it/image.jpg?width=640&format=pjpg'
  )
  t.is(parsed.searchParams.get('format'), null)
})

test('image is null without og:image', async t => {
  t.is(await scrapeImage(), null)
})
