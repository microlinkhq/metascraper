'use strict'

const got = require('got').default
const test = require('ava').default

const listen = require('../../metascraper-helpers/test/helpers/listen')

const ALLOWED_ADDRESS = '127.0.0.1'
const REFUSED_ADDRESS = '::1'

const serveInternal = (_, res) => {
  res.setHeader('content-type', 'application/json')
  res.end('{"icons":[{"src":"https://example.com/internal.png"}]}')
}

const extract = async (url, options) => {
  const metascraper = require('metascraper')([require('..')(options)])
  const html = `<link rel="manifest" href="${url}">`
  const metadata = await metascraper({ url: 'https://example.com', html })
  return metadata.logo
}

test('reads a url on an address that is not refused', async t => {
  const server = await listen(t, ALLOWED_ADDRESS, serveInternal)
  const url = `http://${ALLOWED_ADDRESS}:${server.port}/file`
  t.is(await extract(url), 'https://example.com/internal.png')
  t.true(server.connections() > 0)
})

for (const [host, address] of [
  [`[${REFUSED_ADDRESS}]`, REFUSED_ADDRESS],
  ['localhost', 'localhost']
]) {
  test(`never connects to a private address: ${host}`, async t => {
    const server = await listen(t, address, serveInternal)
    t.falsy(await extract(`http://${host}:${server.port}/file`))
    t.is(server.connections(), 0)
  })

  test(`never follows a redirect to a private address: ${host}`, async t => {
    const internal = await listen(t, address, serveInternal)
    const redirector = await listen(t, ALLOWED_ADDRESS, (_, res) => {
      res.writeHead(302, { location: `http://${host}:${internal.port}/` })
      res.end()
    })
    t.falsy(await extract(`http://${ALLOWED_ADDRESS}:${redirector.port}/`))
    t.true(redirector.connections() > 0)
    t.is(internal.connections(), 0)
  })
}

test('never reuses a connection that other code opened', async t => {
  const server = await listen(t, 'localhost', serveInternal)
  const url = `http://localhost:${server.port}/file`
  await got(url)
  t.is(server.connections(), 1)
  t.falsy(await extract(url))
  t.is(server.requests(), 1)
})
