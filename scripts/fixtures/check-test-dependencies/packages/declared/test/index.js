'use strict'

require('fs/promises')
require('node:fs')
require('@scope/dependency/subpath')
require('dev-dependency')
require('./local')
require(require.resolve('resolved-elsewhere', { paths: [] }))
;['fixture-plugin'].map(name => require(name))

module.exports = { name: 'declared' }
import('dev-dependency')
