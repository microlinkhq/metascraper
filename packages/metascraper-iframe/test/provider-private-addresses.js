'use strict'

const dns = require('dns')
const net = require('net')
const test = require('ava').default

const PROVIDER_URL = 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'

const lookup = dns.lookup
const connect = net.Socket.prototype.connect

test.afterEach.always(() => {
  dns.lookup = lookup
  net.Socket.prototype.connect = connect
})

test.serial(
  'never connects to a provider that resolves to a private address',
  async t => {
    let lookups = 0
    let connections = 0
    dns.lookup = (_, options, callback) => {
      lookups++
      const answer = { address: '169.254.169.254', family: 4 }
      if (options.all) return callback(null, [answer])
      callback(null, answer.address, answer.family)
    }
    net.Socket.prototype.connect = function (...args) {
      const [options] = Array.isArray(args[0]) ? args[0] : args
      const resolve = options.lookup ?? dns.lookup
      resolve(options.host, { all: true }, error => {
        if (!error) connections++
        this.destroy(error ?? new Error('stubbed connection'))
      })
      return this
    }
    const metascraper = require('metascraper')([
      require('..')({ gotOpts: { retry: { limit: 0 } } })
    ])
    const { iframe } = await metascraper({ url: PROVIDER_URL, html: '<p>' })
    t.falsy(iframe)
    t.true(lookups > 0)
    t.is(connections, 0)
  }
)
