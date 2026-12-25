import { expectError, expectType } from 'tsd'
import metascraperLogoFavicon = require('../../src')

metascraperLogoFavicon()
metascraperLogoFavicon({})
metascraperLogoFavicon({ gotOpts: { timeout: { request: 5000 }, retry: { limit: 0 } } })
metascraperLogoFavicon({ gotOpts: { timeout: 5000, retry: 0 } })
metascraperLogoFavicon({
  resolveFaviconUrl: async (faviconUrl, contentTypes, gotOpts) => {
    expectType<number | undefined>(typeof gotOpts?.retry === 'number' ? gotOpts.retry : undefined)
    return undefined
  }
})
expectError(metascraperLogoFavicon({ gotOpts: { lookup: undefined } }))
expectError(metascraperLogoFavicon({ gotOpts: 'fast' }))
