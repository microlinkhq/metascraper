'use strict'

const test = require('ava').default

const { getMedia, DEFAULT_FLAGS } = require('../src/get-media')

test('retry count increments for each attempt', async t => {
  const retryCounts = []
  const callTimeouts = []

  const result = await getMedia({
    targetUrl: 'https://example.com/watch',
    retry: 2,
    timeout: 1000,
    props: {},
    getArgs: async ({ url, retryCount, flags }) => {
      retryCounts.push(retryCount)
      return { url, flags }
    },
    run: async (_url, _flags, opts) => {
      callTimeouts.push(opts.timeout)
      const error = new Error('boom')
      error.stderr = 'temporary network error'
      throw error
    }
  })

  t.deepEqual(result, {})
  t.deepEqual(retryCounts, [0, 1, 2])
  t.is(callTimeouts.length, 3)
})

test('stop retrying when URL is unsupported for non-youtube domains', async t => {
  const retryCounts = []

  const result = await getMedia({
    targetUrl: 'https://example.com/watch',
    retry: 10,
    timeout: 1000,
    props: {},
    getArgs: async ({ url, retryCount, flags }) => {
      retryCounts.push(retryCount)
      return { url, flags }
    },
    run: async () => {
      const error = new Error('unsupported')
      error.stderr = 'Unsupported URL'
      throw error
    }
  })

  t.deepEqual(result, {})
  t.deepEqual(retryCounts, [0])
})

test('keep retrying youtube unsupported errors until retry limit', async t => {
  const retryCounts = []

  const result = await getMedia({
    targetUrl: 'https://www.youtube.com/watch?v=123',
    retry: 1,
    timeout: 1000,
    props: {},
    getArgs: async ({ url, retryCount, flags }) => {
      retryCounts.push(retryCount)
      return { url, flags }
    },
    run: async () => {
      const error = new Error('unsupported')
      error.stderr = 'Unsupported URL'
      throw error
    }
  })

  t.deepEqual(result, {})
  t.deepEqual(retryCounts, [0, 1])
})

const retryCountsFor = async (targetUrl, stderr) => {
  const retryCounts = []
  await getMedia({
    targetUrl,
    retry: 1,
    timeout: 1000,
    props: {},
    getArgs: async ({ url, retryCount, flags }) => {
      retryCounts.push(retryCount)
      return { url, flags }
    },
    run: async () => {
      const error = new Error(stderr)
      error.stderr = stderr
      throw error
    }
  })
  return retryCounts
}

const unsupportedRetryCounts = targetUrl =>
  retryCountsFor(targetUrl, 'Unsupported URL')

for (const targetUrl of [
  'https://youtu.be/123',
  'https://m.youtube.com/watch?v=123',
  'https://www.youtube-nocookie.com/embed/123',
  'https://www.youtubekids.com/watch?v=123',
  'https://youtube.googleapis.com/v/123'
]) {
  test(`keep retrying unsupported errors on the youtube host of ${targetUrl}`, async t => {
    t.deepEqual(await unsupportedRetryCounts(targetUrl), [0, 1])
  })
}

for (const targetUrl of [
  'https://www.youtube.com/watch?v=123',
  'https://youtu.be/123'
]) {
  test(`keep retrying transient errors on the youtube host of ${targetUrl}`, async t => {
    t.deepEqual(
      await retryCountsFor(targetUrl, 'temporary network error'),
      [0, 1]
    )
  })
}

test('stop retrying unsupported errors on a host that only mentions youtube', async t => {
  t.deepEqual(
    await unsupportedRetryCounts('https://youtube.evil.com/watch?v=123'),
    [0]
  )
})

test('an args callback that writes into flags never changes the defaults', async t => {
  const defaults = { ...DEFAULT_FLAGS }
  const seen = []
  const fetchMedia = () =>
    getMedia({
      targetUrl: 'https://example.com/watch',
      retry: 1,
      timeout: 1000,
      props: {},
      getArgs: async ({ url, retryCount, flags }) => {
        seen.push({ ...flags })
        flags.proxy = `http://proxy-${retryCount}.example`
        return { url, flags }
      },
      run: async () => {
        const error = new Error('boom')
        error.stderr = 'temporary network error'
        throw error
      }
    })

  await fetchMedia()
  await fetchMedia()

  t.deepEqual(DEFAULT_FLAGS, defaults)
  t.is(seen.length, 4)
  for (const flags of seen) t.deepEqual(flags, defaults)
})

test('the factory runs youtube-dl through the runner it is given', async t => {
  const createGetMedia = require('../src/get-media')
  const calls = []
  const getMediaOf = createGetMedia({
    retry: 0,
    timeout: 1000,
    run: async (url, flags, opts) => {
      calls.push({ url, flags, opts })
      return { title: 'from the runner' }
    }
  })

  const result = await getMediaOf('https://example.com/watch')

  t.deepEqual(result, { title: 'from the runner' })
  t.is(calls.length, 1)
  t.is(calls[0].url, 'https://example.com/watch')
  t.true(calls[0].flags.dumpSingleJson)
  t.is(typeof calls[0].opts.timeout, 'number')
})
