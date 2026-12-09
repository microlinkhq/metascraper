'use strict'

const {
  normalizeUrl,
  logo,
  url: toUrl,
  composeRule
} = require('@metascraper/helpers')
const { dataUriToBuffer } = require('data-uri-to-buffer')
const asyncMemoizeOne = require('async-memoize-one')
const { chain, toLower } = require('lodash')
const memoize = require('@keyvhq/memoize')

const got = require('@kikobeats/got')

const parseSize = str => {
  const parse = Number(chain(str).split('x').first().value())
  return Number.isNaN(parse) ? 0 : parse
}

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
        ...gotOpts,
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
        const result = JSON.parse(dataUriToBuffer(manifestUrl))
        return result
      } catch (_) {
        return undefined
      }
    }

    return fetchManifest(manifestUrl)
  }

  const iconBaseOf = ($, url) => {
    const manifestUrl = manifestUrlOf($, url)
    return isDataUri(manifestUrl) ? url : manifestUrl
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
        .map(props => Object.assign(props, { size: parseSize(props.sizes) }))
        .orderBy('size', 'desc')
        .first()
        .get('src')
        .value()

      return logo(iconSrc, { url: iconBaseOf(htmlDom, url) })
    }
  }

  rules.pkgName = 'metascraper-manifest'

  return rules
}

module.exports.parseSize = parseSize
