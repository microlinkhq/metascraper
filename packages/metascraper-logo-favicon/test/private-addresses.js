'use strict'

const test = require('ava').default

const listen = require('../../metascraper-helpers/test/helpers/listen')

const ALLOWED_ADDRESS = '127.0.0.1'
const REFUSED_ADDRESS = '::1'

const serveInternal = (_, res) => {
  res.setHeader('content-type', 'image/png')
  res.end('png')
}

const extract = async (url, options) => {
  const metascraper = require('metascraper')([
    require('..')({ ...options, favicon: false, google: false })
  ])
  const html = `<link rel="icon" sizes="32x32" href="${url}">`
  const metadata = await metascraper({ url: 'https://example.com', html })
  return metadata.logo
}

test('reads a url on an address that is not refused', async t => {
  const server = await listen(t, ALLOWED_ADDRESS, serveInternal)
  const url = `http://${ALLOWED_ADDRESS}:${server.port}/file`
  t.is(await extract(url), url)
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
