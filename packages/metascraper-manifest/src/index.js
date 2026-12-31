'use strict'

const {
  normalizeUrl,
  publicGotOptions,
  logo,
  url: toUrl,
  composeRule
} = require('@metascraper/helpers')
const { dataUriToBuffer } = require('data-uri-to-buffer')
const { chain, toLower } = require('lodash')
const memoize = require('@keyvhq/memoize')

const got = require('got').default

// `sizes` is a space separated list, so an icon is as big as its biggest size
const parseSize = sizes =>
  `${sizes}`
    .trim()
    .split(/\s+/)
    .reduce((max, size) => Math.max(max, Number(size.split(/x/i)[0]) || 0), 0)

const ANSWERED_ERROR_CODES = new Set([
  'ERR_BODY_PARSE_FAILURE',
  'ERR_NON_2XX_3XX_RESPONSE',
  'ERR_TOO_MANY_REDIRECTS'
])

const RETRYABLE_CLIENT_ERRORS = new Set([408, 429])

const FAILED_DOWNLOAD = false

const FAILED_DOWNLOAD_TTL = 5 * 60 * 1000

const isAbsent = ({ code, response }) =>
  ANSWERED_ERROR_CODES.has(code) &&
  response.statusCode < 500 &&
  !RETRYABLE_CLIENT_ERRORS.has(response.statusCode)

const isDataUri = url => url.startsWith('data:')

const withAbsoluteIconSrcs = (manifest, baseUrl) => {
  if (!Array.isArray(manifest?.icons)) return manifest
  const icons = manifest.icons.map(icon => ({
    ...icon,
    src: toUrl(icon?.src, { url: baseUrl })
  }))
  return { ...manifest, icons }
}

const createFetchManifest = ({ gotOpts, keyvOpts } = {}) => {
  const fetchManifest = async manifestUrl => {
    try {
      const { body: manifest, url } = await got(manifestUrl, {
        ...publicGotOptions(gotOpts),
        responseType: 'json',
        throwHttpErrors: true
      })
      return withAbsoluteIconSrcs(manifest, url) || undefined
    } catch (error) {
      return isAbsent(error) ? undefined : FAILED_DOWNLOAD
    }
  }

  const memoized = memoize(fetchManifest, keyvOpts, {
    value: value => (value === undefined ? null : value),
    ttl: value =>
      value === FAILED_DOWNLOAD
        ? Math.min(FAILED_DOWNLOAD_TTL, keyvOpts?.ttl || Infinity)
        : undefined
  })

  const downloads = new WeakMap()

  return (extraction, manifestUrl) => {
    if (!downloads.has(extraction)) {
      downloads.set(
        extraction,
        memoized(manifestUrl).catch(() => undefined)
      )
    }
    return downloads.get(extraction)
  }
}

module.exports = opts => {
  const fetchManifest = createFetchManifest(opts)

  const manifestUrlOf = ($, url) => {
    const href = $('link[rel="manifest"]').attr('href')
    return href && normalizeUrl(url, href)
  }

  const toManifest = extraction => {
    const { htmlDom: $, url } = extraction
    const manifestUrl = manifestUrlOf($, url)
    if (!manifestUrl) return

    if (isDataUri(manifestUrl)) {
      try {
        return withAbsoluteIconSrcs(
          JSON.parse(dataUriToBuffer(manifestUrl)),
          url
        )
      } catch (_) {
        return undefined
      }
    }

    return fetchManifest(extraction, manifestUrl)
  }

  const manifest = field => extraction =>
    composeRule(() => toManifest(extraction))(field)(extraction)

  const rules = {
    lang: manifest({ from: 'lang' }),
    description: manifest({ from: 'description' }),
    publisher: [manifest({ from: 'short_name', to: 'publisher' })],
    logo: async extraction => {
      const { htmlDom, url } = extraction
      const manifest = await toManifest(extraction)
      if (!manifest) return

      const iconSrc = chain(manifest)
        .get('icons')
        .filter(icon => toLower(icon.purpose) !== 'monochrome')
        .map(icon => ({ ...icon, size: parseSize(icon.sizes) }))
        .orderBy('size', 'desc')
        .first()
        .get('src')
        .value()

      return logo(iconSrc, { url: manifestUrlOf(htmlDom, url) })
    }
  }

  rules.pkgName = 'metascraper-manifest'

  return rules
}

module.exports.parseSize = parseSize
