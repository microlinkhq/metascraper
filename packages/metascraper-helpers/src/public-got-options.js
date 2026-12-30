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

const requirePublicAddress = dnsLookup => options => {
  const { hostname } = options.url
  if (literalAddresses(hostname)?.some(address => isReserved(address))) {
    throw new ReservedAddressRangeError({ url: hostname })
  }
  options.dnsLookup = dnsLookup
}

const dropRedirectResponse = error => {
  if (error.code === ReservedAddressRangeError.CODE) {
    Object.defineProperty(error, 'response', { value: undefined })
  }
  return error
}

const toLookup = dnsCache =>
  typeof dnsCache?.lookup === 'function'
    ? dnsCache.lookup.bind(dnsCache)
    : dns.lookup

const controlsConnections = gotOpts =>
  Boolean(
    gotOpts?.dnsLookup ||
      gotOpts?.createConnection ||
      (gotOpts?.agent?.http && gotOpts.agent.https)
  )

const withPublicAgent = ({ http, https, ...agent } = {}) => ({
  ...agent,
  http: http || publicAgent.http,
  https: https || publicAgent.https
})

module.exports = gotOpts => {
  if (controlsConnections(gotOpts)) return gotOpts
  const { agent, dnsCache, hooks, ...options } = gotOpts ?? {}
  const dnsLookup = createLookup(toLookup(dnsCache))
  return {
    ...options,
    agent: withPublicAgent(agent || undefined),
    dnsLookup,
    enableUnixSockets: false,
    hooks: {
      ...hooks,
      beforeRequest: [
        ...(hooks?.beforeRequest ?? []),
        requirePublicAddress(dnsLookup)
      ],
      beforeError: [dropRedirectResponse, ...(hooks?.beforeError ?? [])]
    }
  }
}
