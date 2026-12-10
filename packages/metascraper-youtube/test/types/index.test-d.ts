import { expectError } from 'tsd'
import metascraperYoutube = require('../../src')

metascraperYoutube()
metascraperYoutube({})
metascraperYoutube({ gotOpts: { timeout: { request: 5000 } } })

expectError(metascraperYoutube({ gotOpts: 'fast' }))
expectError(metascraperYoutube({ gotOpts: 1 }))
expectError(metascraperYoutube({ keyvOpts: {} }))
