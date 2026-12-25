import { expectError } from 'tsd'
import metascraperIframe = require('../../src')

metascraperIframe()
metascraperIframe({})
metascraperIframe({ gotOpts: { timeout: { request: 5000 }, retry: { limit: 0 } } })
expectError(metascraperIframe({ gotOpts: { timeout: 5000 } }))
expectError(metascraperIframe({ gotOpts: { retry: 0 } }))
expectError(metascraperIframe({ gotOpts: { lookup: undefined } }))
expectError(metascraperIframe({ gotOpts: 'fast' }))
