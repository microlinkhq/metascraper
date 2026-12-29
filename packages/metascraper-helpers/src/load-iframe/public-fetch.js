'use strict'

const dns = require('node:dns')
const { Agent, buildConnector, fetch } = require('undici')
const {
  ReservedAddressRangeError,
  createLookup,
  isReserved,
  literalAddresses
} = require('@kikobeats/got-guard')

const connectToPublicName = buildConnector({ lookup: createLookup(dns.lookup) })

const connect = (options, callback) => {
  const { hostname } = options
  if (literalAddresses(hostname)?.some(address => isReserved(address))) {
    callback(new ReservedAddressRangeError({ url: hostname }), null)
    return
  }
  return connectToPublicName(options, callback)
}

const dispatcher = new Agent({ connect })

module.exports = (url, options) => fetch(url, { ...options, dispatcher })
