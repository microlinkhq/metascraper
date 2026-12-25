import { expectError } from 'tsd'
import metascraperManifest = require('../../src')

metascraperManifest()
metascraperManifest({})
metascraperManifest({ gotOpts: { timeout: { request: 5000 }, retry: { limit: 0 } } })
expectError(metascraperManifest({ gotOpts: { timeout: 5000 } }))
expectError(metascraperManifest({ gotOpts: { retry: 0 } }))
expectError(metascraperManifest({ gotOpts: { lookup: undefined } }))
expectError(metascraperManifest({ gotOpts: 'fast' }))
