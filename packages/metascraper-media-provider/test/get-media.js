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
