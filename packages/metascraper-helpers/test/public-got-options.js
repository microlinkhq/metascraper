'use strict'

const dns = require('dns')
const { promisify } = require('util')
const test = require('ava').default

const { publicGotOptions } = require('..')

const lookupWith = options =>
  promisify(publicGotOptions(options).dnsLookup)('example.com', { all: true })

const answering = address => ({
  lookup: (_, options, callback) => callback(null, [{ address, family: 4 }])
})

test('leaves the options of a caller that controls its connections', t => {
  for (const options of [{ agent: {} }, { dnsLookup: dns.lookup }]) {
    t.is(publicGotOptions(options), options)
  }
})

test('keeps the other options and runs its hook last', t => {
  const hook = () => {}
  const { hooks, timeout } = publicGotOptions({
    timeout: { request: 1000 },
    hooks: { beforeRequest: [hook], beforeRetry: [hook] }
  })
  t.deepEqual(timeout, { request: 1000 })
  t.deepEqual(hooks.beforeRetry, [hook])
  t.is(hooks.beforeRequest.length, 2)
  t.is(hooks.beforeRequest[0], hook)
})

test('checks the answers of a dns cache', async t => {
  const answers = await lookupWith({ dnsCache: answering('93.184.216.34') })
  t.is(answers[0].address, '93.184.216.34')
  await t.throwsAsync(lookupWith({ dnsCache: answering('10.0.0.1') }), {
    code: 'ERESERVEDADDRESSRANGE'
  })
  t.is(publicGotOptions({ dnsCache: true }).dnsCache, undefined)
})
