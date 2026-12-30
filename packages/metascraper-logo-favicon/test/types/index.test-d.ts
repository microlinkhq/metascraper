import { expectAssignable, expectError, expectType } from 'tsd'
import metascraperLogoFavicon = require('../../src')

metascraperLogoFavicon()
metascraperLogoFavicon({})
metascraperLogoFavicon({ gotOpts: { timeout: { request: 5000 }, retry: { limit: 0 } } })
metascraperLogoFavicon({ gotOpts: { timeout: 5000, retry: 0 } })
metascraperLogoFavicon({
  resolveFaviconUrl: async (faviconUrl, contentTypes, gotOpts) => {
    expectAssignable<typeof gotOpts>({ timeout: 5000, retry: 0 })
    return undefined
  }
})
metascraperLogoFavicon({
  resolveFaviconUrl: async () => {
    throw new Error('try again later')
  }
})
metascraperLogoFavicon({
  resolveFaviconUrl: async (faviconUrl, contentTypes, gotOpts) => {
    const response = await metascraperLogoFavicon.resolveFaviconUrlOrThrow(faviconUrl, contentTypes, gotOpts)
    expectType<Buffer | string | undefined>(response?.body)
    return response
  }
})
metascraperLogoFavicon({
  pickFn: async (sizes, { gotOpts, resolveFaviconUrl, pickBiggerSize }) => {
    expectAssignable<typeof gotOpts>({ timeout: 5000, retry: 0 })
    const response = await resolveFaviconUrl(sizes[0].url, undefined, gotOpts)
    expectType<Buffer | string | undefined>(response?.body)
    return pickBiggerSize(sizes, { gotOpts: { timeout: 5000, retry: 0 } })
  }
})
metascraperLogoFavicon.resolveFaviconUrlOrThrow('https://example.com/favicon.ico')
expectError(metascraperLogoFavicon({ gotOpts: { lookup: undefined } }))
expectError(metascraperLogoFavicon({ gotOpts: 'fast' }))
