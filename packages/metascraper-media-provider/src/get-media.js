'use strict'

const debug = require('debug-logfmt')(
  'metascraper-media-provider:provider:generic'
)
const { serializeError } = require('serialize-error')
const { isUrlOnDomains } = require('@metascraper/helpers')
const asyncMemoizeOne = require('async-memoize-one')
const youtubedl = require('youtube-dl-exec')

const RE_UNSUPPORTED_URL = /Unsupported URL/

const YOUTUBE_DOMAINS = [
  'youtube.com',
  'youtu.be',
  'youtube-nocookie.com',
  'youtubekids.com',
  'youtube.googleapis.com'
]

const DEFAULT_FLAGS = {
  dumpSingleJson: true,
  noCheckCertificates: true,
  noWarnings: true,
  preferFreeFormats: true
}

const getMedia = async ({
  targetUrl,
  getArgs,
  retry,
  timeout,
  props,
  run = youtubedl
}) => {
  let retryCount = 0
  let isSupportedURL = true
  let data
  const startTime = Date.now()

  const isTimeout = () =>
    timeout !== Infinity && Date.now() - startTime >= timeout

  const getRemainingTimeout = () =>
    timeout === Infinity
      ? Infinity
      : Math.max(1, timeout - (Date.now() - startTime))

  const shouldRetry = () =>
    isSupportedURL && !isTimeout() && data === undefined && retryCount <= retry

  do {
    try {
      const { url, flags } = await getArgs({
        url: targetUrl,
        retryCount,
        flags: { ...DEFAULT_FLAGS }
      })

      data = await run(url, flags, { timeout: getRemainingTimeout(), ...props })
    } catch (error) {
      const isYoutube = isUrlOnDomains(targetUrl, YOUTUBE_DOMAINS)
      const isUnsupported = RE_UNSUPPORTED_URL.test(error.stderr)
      isSupportedURL = isYoutube ? isUnsupported : !isUnsupported

      if (shouldRetry()) {
        debug('getInfo:error', { retryCount }, serializeError(error))
      }
    }

    retryCount += 1
  } while (shouldRetry())

  return data ?? {}
}

module.exports = ({
  timeout = 30000,
  retry = 2,
  args: getArgs = ({ url, flags }) => ({ url, flags }),
  run,
  ...props
}) =>
  asyncMemoizeOne(targetUrl =>
    getMedia({
      targetUrl,
      getArgs,
      retry,
      timeout,
      props,
      run
    })
  )

module.exports.DEFAULT_FLAGS = DEFAULT_FLAGS
module.exports.getMedia = getMedia
