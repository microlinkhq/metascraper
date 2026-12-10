'use strict'

require('missing-dependency')
require('undeclared')
require('fixture-plugin')
;['fixture-plugin'].map(name => require(name))
