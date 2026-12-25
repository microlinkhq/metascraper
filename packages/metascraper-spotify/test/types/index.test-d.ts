import { expectError } from 'tsd'
import metascraperSpotify = require('../../src')

metascraperSpotify()
metascraperSpotify({})
metascraperSpotify({ gotOpts: { timeout: { request: 5000 }, retry: { limit: 0 } } })
expectError(metascraperSpotify({ gotOpts: { timeout: 5000 } }))
expectError(metascraperSpotify({ gotOpts: { retry: 0 } }))
expectError(metascraperSpotify({ gotOpts: { lookup: undefined } }))
expectError(metascraperSpotify({ gotOpts: 'fast' }))
