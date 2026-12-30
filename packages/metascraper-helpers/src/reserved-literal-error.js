'use strict'

const {
  ReservedAddressRangeError,
  isReserved,
  literalAddresses
} = require('@kikobeats/got-guard')

module.exports = hostname => {
  if (literalAddresses(hostname)?.some(address => isReserved(address))) {
    return new ReservedAddressRangeError({ url: hostname })
  }
}
