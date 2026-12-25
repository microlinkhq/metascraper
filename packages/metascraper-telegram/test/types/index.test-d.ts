import { expectError } from 'tsd'
import metascraperTelegram = require('../../src')

metascraperTelegram()
metascraperTelegram({})
metascraperTelegram({ gotOpts: { timeout: { request: 5000 }, retry: { limit: 0 } } })
expectError(metascraperTelegram({ gotOpts: { timeout: 5000 } }))
expectError(metascraperTelegram({ gotOpts: { retry: 0 } }))
expectError(metascraperTelegram({ gotOpts: { lookup: undefined } }))
expectError(metascraperTelegram({ gotOpts: 'fast' }))
