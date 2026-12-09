'use strict'

const test = require('ava').default

const { runServer } = require('./helpers')

test('find audio inside an iframe with the default getIframe', async t => {
  const url = await runServer(t, ({ res }) => {
    res.setHeader('Content-Type', 'text/html')
    res.end(
      '<meta property="og:audio" content="https://cdn.microlink.io/file-examples/sample.mp3">'
    )
  })
  const metascraper = require('metascraper')([require('../src')()])
  const metadata = await metascraper({ html: `<iframe src="${url}">`, url })
  t.is(metadata.audio, 'https://cdn.microlink.io/file-examples/sample.mp3')
})
