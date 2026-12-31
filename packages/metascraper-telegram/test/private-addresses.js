'use strict'

const test = require('ava').default

const listen = require('../../metascraper-helpers/test/helpers/listen')

const ALLOWED_ADDRESS = '127.0.0.1'
const REFUSED_ADDRESS = '::1'

const serveInternal = (_, res) => {
  res.setHeader('content-type', 'text/html')
  res.end('<time class="datetime" datetime="2026-12-22T00:00:00.000Z"></time>')
}

const extract = async (url, options) => {
  const metascraper = require('metascraper')([require('..')(options)])
  const html = `<iframe src="${url}"></iframe>`
  const metadata = await metascraper({ url: 'https://t.me/a/1', html })
  return metadata.date
}

test('reads a url on an address that is not refused', async t => {
  const server = await listen(t, ALLOWED_ADDRESS, serveInternal)
  const url = `http://${ALLOWED_ADDRESS}:${server.port}/file`
  t.is(await extract(url), '2026-12-22T00:00:00.000Z')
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
