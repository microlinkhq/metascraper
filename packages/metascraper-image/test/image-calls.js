'use strict'

const test = require('ava').default
const helpers = require('@metascraper/helpers')

const calls = []
const { image } = helpers
helpers.image = (value, opts) => {
  calls.push(value)
  return image(value, opts)
}

const metascraper = require('metascraper')([require('..')()])

const PIXEL_GIF =
  'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'

const callsFor = async body => {
  calls.length = 0
  const html = `<!DOCTYPE html><html><head></head><body>${body}</body></html>`
  const { image } = await metascraper({ html, url: 'https://example.com/' })
  return { image, calls: [...calls] }
}

const REJECTED = [
  `<img src="${PIXEL_GIF}">`,
  '<img src="/blank.gif">',
  '<img src="">',
  '<img src=" ">',
  '<img src="//bat.bing.com/action/0?ti=1">',
  '<img src="https://www.smyk.com/sbbi/?sbbpg=utMedia">',
  '<img src="/v/clip.mp4">',
  `<img src="/${'a'.repeat(2049)}.jpg">`,
  '<img src="http://[::1">',
  `<img src="${PIXEL_GIF}" data-src="//t.co/1/i/adsct">`,
  `<img src="${PIXEL_GIF}" srcset="/spacer.gif 1x, //www.facebook.com/tr?id=1 2x">`
]

test.serial('never call image() for a rejected img candidate', async t => {
  const result = await callsFor(
    `<article id="content">${REJECTED.join('')}</article>${REJECTED.join(
      ''
    )}<img alt="author" src="/blank.gif">`
  )
  t.is(result.image, null)
  t.deepEqual(result.calls, [])
})

test.serial('call image() once for the img a rule returns', async t => {
  const result = await callsFor(
    `<article id="content">${REJECTED.join(
      ''
    )}<img src="/real.jpg"></article>${REJECTED.join('')}`
  )
  t.is(result.image, 'https://example.com/real.jpg')
  t.deepEqual(result.calls, ['/real.jpg'])
})

test.serial('decide each img once across the img rules', async t => {
  const result = await callsFor(
    '<article id="content"><img src="data:image/png;base64,"></article><img src="/real.jpg">'
  )
  t.is(result.image, 'https://example.com/real.jpg')
  t.deepEqual(result.calls, ['data:image/png;base64,', '/real.jpg'])
})
