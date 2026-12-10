import { expectError, expectType } from 'tsd'
import metascraperMediaProvider = require('../../src')

metascraperMediaProvider()
metascraperMediaProvider({ timeout: 15000, retry: 1, playlists: false })

/* process options reach the spawned youtube-dl */
metascraperMediaProvider({ cwd: '/tmp', env: { HOME: '/tmp' } })

/* youtube-dl flags are set from `args`, not at the top level */
expectError(metascraperMediaProvider({ dumpSingleJson: true }))

metascraperMediaProvider({
  args: ({ url, flags, retryCount }) => {
    expectType<string>(url)
    expectType<number>(retryCount)
    return { url, flags: { ...flags, proxy: String(retryCount) } }
  }
})
metascraperMediaProvider({ args: async ({ url, flags }) => ({ url, flags }) })
expectError(metascraperMediaProvider({ args: ({ url }) => ({ url }) }))

metascraperMediaProvider({
  run: async (url, flags, opts) => {
    expectType<number>(opts.timeout)
    return opts.cwd
  }
})

/* removed options are rejected */
expectError(metascraperMediaProvider({ cacheDir: '/tmp' }))
expectError(metascraperMediaProvider({ getProxy: true }))
expectError(metascraperMediaProvider({ gotOpts: {} }))
