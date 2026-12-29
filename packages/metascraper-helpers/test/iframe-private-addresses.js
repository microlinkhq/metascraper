'use strict'

const cheerio = require('cheerio')
const { once } = require('events')
const http = require('http')
const test = require('ava').default

const { defaultGetIframe, loadIframe } = require('..')

const PAGE_URL = 'https://example.com'
const ALLOWED_ADDRESS = '127.0.0.1'
const REFUSED_ADDRESS = '::1'

const listen = async (t, address, handler) => {
  const server = http.createServer(handler)
  let connections = 0
  server.on('connection', () => connections++)
  server.listen(0, address)
  await once(server, 'listening')
  t.teardown(() => {
    server.close()
    server.closeAllConnections()
  })
  return { port: server.address().port, connections: () => connections }
}

const servePage = (_, res) => {
  res.setHeader('content-type', 'text/html')
  res.end('<p>internal</p>')
}

const loadText = async src => {
  const $ = cheerio.load('<iframe></iframe>')
  $('iframe').attr('src', src)
  const $iframe = await loadIframe(PAGE_URL, $, { timeout: 20000 })
  return $iframe('p').text()
}

test('reads a page on an address that is not refused', async t => {
  const server = await listen(t, ALLOWED_ADDRESS, servePage)
  t.is(await loadText(`http://${ALLOWED_ADDRESS}:${server.port}/`), 'internal')
  t.is(server.connections(), 1)
})

test('never connects to a private address', async t => {
  const server = await listen(t, REFUSED_ADDRESS, servePage)
  t.is(await loadText(`http://[${REFUSED_ADDRESS}]:${server.port}/`), '')
  t.is(server.connections(), 0)
})

for (const protocol of ['http', 'https']) {
  test(`never connects to a name that resolves to a private address: ${protocol}`, async t => {
    const server = await listen(t, 'localhost', servePage)
    t.is(await loadText(`${protocol}://localhost:${server.port}/`), '')
    t.is(server.connections(), 0)
  })
}

for (const host of [`[${REFUSED_ADDRESS}]`, 'localhost']) {
  test(`never follows a redirect to a private address: ${host}`, async t => {
    const listenOn = host === 'localhost' ? host : REFUSED_ADDRESS
    const internal = await listen(t, listenOn, servePage)
    const redirector = await listen(t, ALLOWED_ADDRESS, (_, res) => {
      res.writeHead(302, { location: `http://${host}:${internal.port}/` })
      res.end()
    })
    t.is(await loadText(`http://${ALLOWED_ADDRESS}:${redirector.port}/`), '')
    t.is(redirector.connections(), 1)
    t.is(internal.connections(), 0)
  })
}

test('the default getIframe never connects to a private address', async t => {
  const server = await listen(t, REFUSED_ADDRESS, servePage)
  const src = `http://[${REFUSED_ADDRESS}]:${server.port}/`
  const $iframe = await defaultGetIframe(PAGE_URL, cheerio.load(''), { src })
  t.is($iframe('p').text(), '')
  t.is(server.connections(), 0)
})
