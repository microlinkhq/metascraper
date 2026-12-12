'use strict'

require('missing-dependency')
require('undeclared')
require('fixture-plugin')
;['fixture-plugin'].map(name => require(name))
;["isn't", 'fixture-quoted'].map(name => require(name))
;['fixture-double'].map(name => require(name))
import('missing-dynamic-dependency')
