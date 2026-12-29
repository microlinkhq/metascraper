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

const IDLE_SOCKET_TIMEOUT = 5000

const AGENT_OPTIONS = {
  keepAlive: true,
  scheduling: 'lifo',
  timeout: IDLE_SOCKET_TIMEOUT
}

const publicAgent = {
  http: new http.Agent(AGENT_OPTIONS),
  https: new https.Agent(AGENT_OPTIONS)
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
  Boolean(dnsLookup || (agent?.http && agent.https))

const withPublicAgent = ({ http, https, ...agent } = {}) => ({
  ...agent,
  http: http || publicAgent.http,
  https: https || publicAgent.https
})

module.exports = gotOpts => {
  if (controlsConnections(gotOpts)) return gotOpts
  const { agent, dnsCache, hooks, ...options } = gotOpts ?? {}
  return {
    ...options,
    agent: withPublicAgent(agent || undefined),
    dnsLookup: createLookup(toLookup(dnsCache)),
    hooks: {
      ...hooks,
      beforeRequest: [...(hooks?.beforeRequest ?? []), refusePrivateLiteral]
    }
  }
}
