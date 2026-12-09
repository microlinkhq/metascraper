import { expectError } from 'tsd'
import metascraperReadability = require('../../src')

metascraperReadability()
metascraperReadability({ readabilityOpts: { disableJSONLD: true } })
metascraperReadability({ readabilityOpts: { charThreshold: 100 } })

expectError(metascraperReadability({ readabilityOpts: { responseType: 'json' } }))
expectError(metascraperReadability({ readabilityOpts: { disableJSONLD: 'yes' } }))
