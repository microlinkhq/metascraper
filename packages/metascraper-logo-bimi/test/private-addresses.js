'use strict'

const test = require('ava').default

const listen = require('../../metascraper-helpers/test/helpers/listen')

const extract = async logoUrl => {
  const metascraper = require('metascraper')([
    require('..')({
      gotOpts: { retry: { limit: 0 } },
      resolveTxt: async () => [[`v=BIMI1; l=${logoUrl};`]]
    })
  ])
  const { logo } = await metascraper({
    url: 'https://example.com',
    html: '<html></html>'
  })
  return logo
}

test('needs no options', t => {
  t.notThrows(() => require('..')())
})

test('connects to an address that is not refused', async t => {
  const server = await listen(t, '127.0.0.1', () => {})
  await extract(`https://127.0.0.1:${server.port}/logo.svg`)
  t.is(server.connections(), 1)
})

for (const [host, address] of [
  ['[::1]', '::1'],
  ['localhost', 'localhost']
]) {
  test(`never connects to a private address: ${host}`, async t => {
    const server = await listen(t, address, () => {})
    t.falsy(await extract(`https://${host}:${server.port}/logo.svg`))
    t.is(server.connections(), 0)
  })
}
