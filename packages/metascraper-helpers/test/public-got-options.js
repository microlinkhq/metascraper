'use strict'

const { once } = require('events')
const dns = require('dns')
const http = require('http')
const https = require('https')
const os = require('os')
const path = require('path')
const { promisify } = require('util')
const { setTimeout } = require('timers/promises')
const got = require('got').default
const test = require('ava').default

const { publicGotOptions } = require('..')
const listen = require('./helpers/listen')

const lookupWith = options =>
  promisify(publicGotOptions(options).dnsLookup)('example.com', { all: true })

const answering = address => ({
  lookup: (_, options, callback) => callback(null, [{ address, family: 4 }])
})

test('leaves the options of a caller that controls its connections', t => {
  const agent = { http: new http.Agent(), https: new https.Agent() }
  for (const options of [
    { agent },
    { dnsLookup: dns.lookup },
    { createConnection: () => {} }
  ]) {
    t.is(publicGotOptions(options), options)
  }
})

for (const [name, agent] of Object.entries({
  empty: {},
  undefined: { http: undefined, https: undefined },
  disabled: { http: false, https: false },
  'http2 only': { http2: undefined },
  'https only': { https: new https.Agent() },
  'http only': { http: new http.Agent() },
  false: false,
  null: null
})) {
  test(`checks the address when the agent leaves a protocol out: ${name}`, async t => {
    const server = await listen(t, 'localhost', (_, res) => res.end('internal'))
    const url = `http://localhost:${server.port}`
    await got(url)
    const options = publicGotOptions({ agent, retry: { limit: 0 } })
    for (const target of [url, `http://[::1]:${server.port}`]) {
      await t.throwsAsync(got(target, options), {
        code: 'ERESERVEDADDRESSRANGE'
      })
    }
    t.is(server.requests(), 1)
  })
}

for (const protocol of ['http', 'https']) {
  test(`fills in the ${protocol} agent the caller leaves out`, t => {
    const { agent } = publicGotOptions({ agent: { [protocol]: undefined } })
    t.is(agent[protocol], publicGotOptions().agent[protocol])
    t.truthy(agent[protocol])
  })
}

for (const hook of ['init', 'beforeRequest']) {
  test(`checks the address when an ${hook} hook replaces the lookup`, async t => {
    const server = await listen(t, 'localhost', (_, res) => res.end('internal'))
    const useOwnLookup = options => {
      options.dnsLookup = dns.lookup
    }
    const options = publicGotOptions({
      hooks: { [hook]: [useOwnLookup] },
      retry: { limit: 0 }
    })
    await t.throwsAsync(got(`http://localhost:${server.port}`, options), {
      code: 'ERESERVEDADDRESSRANGE'
    })
    t.is(server.connections(), 0)
  })
}

test('keeps the http2 agent of the caller', t => {
  const { agent } = publicGotOptions({ agent: { http2: false } })
  t.is(agent.http2, false)
})

for (const [name, location] of Object.entries({
  literal: 'http://[::1]:1/',
  name: 'http://localhost:1/'
})) {
  test(`a refused redirect carries no response: ${name}`, async t => {
    const server = await listen(t, '127.0.0.1', (_, res) => {
      res.writeHead(302, { location })
      res.end()
    })
    const seen = []
    const options = publicGotOptions({
      hooks: {
        beforeError: [
          error => {
            seen.push(error.response)
            return error
          }
        ]
      },
      retry: { limit: 0 }
    })
    const error = await t.throwsAsync(
      got(`http://127.0.0.1:${server.port}`, options),
      { code: 'ERESERVEDADDRESSRANGE' }
    )
    t.is(error.response, undefined)
    t.deepEqual(seen, [undefined])
  })
}

test('keeps the response of any other error', async t => {
  const server = await listen(t, '127.0.0.1', (_, res) => {
    res.writeHead(404)
    res.end()
  })
  const error = await t.throwsAsync(
    got(`http://127.0.0.1:${server.port}`, publicGotOptions())
  )
  t.is(error.response.statusCode, 404)
})

test('accepts null as no options', t => {
  t.is(typeof publicGotOptions(null).dnsLookup, 'function')
})

test('never reaches a unix socket', async t => {
  const socket = path.join(os.tmpdir(), `metascraper-${process.pid}.sock`)
  const server = http.createServer((_, res) => res.end('internal'))
  server.listen(socket)
  await once(server, 'listening')
  t.teardown(() => server.close())
  const url = `http://unix${socket}:/`
  t.is((await got(url, { enableUnixSockets: true })).body, 'internal')
  await t.throwsAsync(got(url, publicGotOptions({ enableUnixSockets: true })), {
    message: /UNIX/i
  })
})

for (const [protocol, { Agent }] of Object.entries({ http, https })) {
  test(`keeps the ${protocol} agent of the caller`, t => {
    const agent = { [protocol]: new Agent() }
    t.is(publicGotOptions({ agent }).agent[protocol], agent[protocol])
  })
}

test('closes a socket the server leaves idle', async t => {
  const server = await listen(t, '127.0.0.1', (_, res) => res.end('ok'))
  server.keepIdleConnections()
  await got(`http://127.0.0.1:${server.port}`, publicGotOptions())
  t.is(await server.openConnections(), 1)
  await setTimeout(6500)
  t.is(await server.openConnections(), 0)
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
