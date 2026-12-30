'use strict'

const guard = require('@kikobeats/got-guard')

const { isReserved } = guard

const TEST_SERVER_ADDRESS = '127.0.0.1'

guard.isReserved = address =>
  address !== TEST_SERVER_ADDRESS && isReserved(address)
