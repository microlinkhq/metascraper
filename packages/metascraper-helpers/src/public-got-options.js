'use strict'

const dns = require('node:dns')
const http = require('node:http')
const https = require('node:https')
const {
  ReservedAddressRangeError,
  createLookup,
  isReserved,
  literalAddresses
} = require('@kikobeats/got-guard')

const agent = {
  http: new http.Agent({ keepAlive: true }),
  https: new https.Agent({ keepAlive: true })
}

const refusePrivateLiteral = ({ url }) => {
  if (literalAddresses(url.hostname)?.some(address => isReserved(address))) {
    throw new ReservedAddressRangeError({ url: url.hostname })
  }
}

const toLookup = dnsCache =>
  typeof dnsCache?.lookup === 'function'
    ? dnsCache.lookup.bind(dnsCache)
    : dns.lookup

const controlsConnections = ({ agent, dnsLookup } = {}) =>
  Boolean(agent || dnsLookup)

module.exports = gotOpts => {
  if (controlsConnections(gotOpts)) return gotOpts
  const { dnsCache, hooks, ...options } = gotOpts ?? {}
  return {
    ...options,
    agent,
    dnsLookup: createLookup(toLookup(dnsCache)),
    hooks: {
      ...hooks,
      beforeRequest: [...(hooks?.beforeRequest ?? []), refusePrivateLiteral]
    }
  }
}
