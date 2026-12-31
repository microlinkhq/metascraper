'use strict'

const dns = require('node:dns')
const { Agent, buildConnector, fetch } = require('undici')
const { createLookup } = require('@kikobeats/got-guard')

const reservedLiteralError = require('../reserved-literal-error')

const connectToPublicName = buildConnector({ lookup: createLookup(dns.lookup) })

const connect = (options, callback) => {
  const error = reservedLiteralError(options.hostname)
  if (error) {
    callback(error, null)
    return
  }
  return connectToPublicName(options, callback)
}

const dispatcher = new Agent({ connect })

module.exports = (url, options) => fetch(url, { ...options, dispatcher })
