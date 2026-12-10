'use strict'

const cheerio = require('cheerio')
const test = require('ava').default

const createMetascraper = opts =>
  require('metascraper')([require('../src')(opts)])

test('reuse iframe fetch across image and video extraction', async t => {
  let calls = 0
  const metascraper = createMetascraper({
    getIframe: async (url, $, { src }) => {
      calls += 1
      t.is(src, 'https://example.com/ok')
      return cheerio.load(`
        <video
          poster="https://cdn.microlink.io/file-examples/sample.png"
          src="https://cdn.microlink.io/file-examples/sample.mp4"
        ></video>
      `)
    }
  })

  const metadata = await metascraper({
    url: 'https://example.com',
    html: '<iframe src="/ok"></iframe>'
  })

  t.is(metadata.image, 'https://cdn.microlink.io/file-examples/sample.png')
  t.is(metadata.video, 'https://cdn.microlink.io/file-examples/sample.mp4')
  t.is(calls, 1)
})

test('a sync getIframe works and is fetched once', async t => {
  let calls = 0
  const metascraper = createMetascraper({
    getIframe: () => {
      calls += 1
      return cheerio.load(`
        <video
          poster="https://cdn.microlink.io/file-examples/sample.png"
          src="https://cdn.microlink.io/file-examples/sample.mp4"
        ></video>
      `)
    }
  })

  const metadata = await metascraper({
    url: 'https://example.com',
    html: '<iframe src="/ok"></iframe>'
  })

  t.is(metadata.image, 'https://cdn.microlink.io/file-examples/sample.png')
  t.is(metadata.video, 'https://cdn.microlink.io/file-examples/sample.mp4')
  t.is(calls, 1)
})
