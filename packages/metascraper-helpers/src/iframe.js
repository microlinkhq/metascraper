'use strict'

const { mapValues } = require('lodash')

const { findRule, has } = require('./rule')
const { normalizeUrl, protocol } = require('./url')
const { documentSize } = require('./load-iframe/document-size')
const loadIframe = require('./load-iframe')
const { $meta, reuseSearches } = require('./dom')

const PROBEABLE_PROTOCOLS = ['http', 'https']

const createGetIframeCached = getIframe => {
  const cacheByHtmlDom = new WeakMap()

  return async (url, $, src) => {
    let cacheBySrc = cacheByHtmlDom.get($)
    if (!cacheBySrc) {
      cacheBySrc = new Map()
      cacheByHtmlDom.set($, cacheBySrc)
    }

    const cachedHtmlDom = cacheBySrc.get(src)
    if (cachedHtmlDom) return cachedHtmlDom

    const pendingHtmlDom = Promise.resolve(getIframe(url, $, { src })).catch(
      error => {
        cacheBySrc.delete(src)
        throw error
      }
    )

    cacheBySrc.set(src, pendingHtmlDom)
    return pendingHtmlDom
  }
}

const MAX_LOADED_SIZE = 2

const loadedSizeByHtmlDom = new WeakMap()

const loadWithinLimit = async (url, $, { src }) => {
  const getLoadedSize = () => loadedSizeByHtmlDom.get($) ?? 0
  if (getLoadedSize() >= MAX_LOADED_SIZE) return $.load('')

  const $page = $.load('<iframe></iframe>')
  $page('iframe').attr('src', src)
  const $iframe = await loadIframe(url, $page)

  const loadedSize = getLoadedSize() + documentSize($iframe)
  loadedSizeByHtmlDom.set($, loadedSize)
  return loadedSize > MAX_LOADED_SIZE ? $.load('') : $iframe
}

const loadOnce = createGetIframeCached(loadWithinLimit)

const defaultGetIframe = (url, $, { src }) => loadOnce(url, $, src)

const withIframe = (rules, getIframe, propName) => {
  const probe = async (src, args) => {
    try {
      const htmlDom = await getIframe(args.url, args.htmlDom, src)
      return await reuseSearches(htmlDom, () =>
        findRule(rules, { ...args, htmlDom }, propName)
      )
    } catch (_) {}
  }

  return rules.concat(async args => {
    const { htmlDom: $, url } = args
    const srcs = $('iframe[src^="http"], iframe[src^="/"]')
      .map((_, el) => $(el).attr('src'))
      .get()
    const twitterPlayer = $meta('twitter:player')($)
    if (twitterPlayer) srcs.push(twitterPlayer)

    const seen = new Set()
    for (const src of srcs) {
      const normalized = normalizeUrl(url, src)
      if (
        !PROBEABLE_PROTOCOLS.includes(protocol(normalized)) ||
        seen.has(normalized)
      ) {
        continue
      }
      seen.add(normalized)
      const value = await probe(normalized, args)
      if (has(value)) return value
    }
  })
}

const createIframeBundle =
  (pkgName, rulesByProp) =>
    ({ getIframe = defaultGetIframe } = {}) => {
      const getIframeCached = createGetIframeCached(getIframe)
      const rules = mapValues(rulesByProp, (propRules, propName) =>
        withIframe(propRules, getIframeCached, propName)
      )
      rules.pkgName = pkgName
      return rules
    }

module.exports = {
  createGetIframeCached,
  createIframeBundle,
  defaultGetIframe,
  loadIframe,
  withIframe
}
