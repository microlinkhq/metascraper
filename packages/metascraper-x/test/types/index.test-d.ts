import { expectError, expectType } from 'tsd'
import metascraperX = require('../../src')

metascraperX()
metascraperX({})
metascraperX({
  resolveUrl: url => {
    expectType<string>(url)
    return url
  }
})
metascraperX({ resolveUrl: async url => url })

expectError(metascraperX({ resolveUrl: (url: string) => url.length }))
expectError(metascraperX({ resolveUrl: 'https://t.co' }))
