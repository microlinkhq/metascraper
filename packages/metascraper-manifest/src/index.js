'use strict'

const {
  normalizeUrl,
  publicGotOptions,
  logo,
  url: toUrl,
  composeRule
} = require('@metascraper/helpers')
const { dataUriToBuffer } = require('data-uri-to-buffer')
const asyncMemoizeOne = require('async-memoize-one')
const { chain, toLower } = require('lodash')
const memoize = require('@keyvhq/memoize')

const got = require('got').default

// `sizes` is a space separated list, so an icon is as big as its biggest size
const parseSize = sizes =>
  `${sizes}`
    .trim()
    .split(/\s+/)
    .reduce((max, size) => Math.max(max, Number(size.split(/x/i)[0]) || 0), 0)

const isDataUri = url => url.startsWith('data:')

const withAbsoluteIconSrcs = (manifest, baseUrl) => {
  if (!Array.isArray(manifest.icons)) return manifest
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
        responseType: 'json'
      })
      return withAbsoluteIconSrcs(manifest, url)
    } catch (_) {}
  }

  return asyncMemoizeOne(
    memoize(fetchManifest, keyvOpts, {
      value: value => (value === undefined ? null : value)
    })
  )
}

module.exports = opts => {
  const fetchManifest = createFetchManifest(opts)

  const manifestUrlOf = ($, url) => {
    const href = $('link[rel="manifest"]').attr('href')
    return href && normalizeUrl(url, href)
  }

  const toManifest = ($, url) => {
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

    return fetchManifest(manifestUrl)
  }

  const manifest = composeRule(toManifest)

  const rules = {
    lang: manifest({ from: 'lang' }),
    description: manifest({ from: 'description' }),
    publisher: [manifest({ from: 'short_name', to: 'publisher' })],
    logo: async ({ htmlDom, url }) => {
      const manifest = await toManifest(htmlDom, url)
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
