'use strict'

const { mapValues } = require('lodash')

const { findRule, has } = require('./rule')
const { normalizeUrl, protocol } = require('./url')
const loadIframe = require('./load-iframe')
const { $meta } = require('./dom')

const PROBEABLE_PROTOCOLS = ['http', 'https']

const defaultGetIframe = (url, $, { src }) => {
  const $iframe = $.load('<iframe></iframe>')
  $iframe('iframe').attr('src', src)
  return loadIframe(url, $iframe)
}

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

const withIframe = (rules, getIframe, propName) => {
  const probe = async (src, args) => {
    try {
      return await findRule(
        rules,
        { ...args, htmlDom: await getIframe(args.url, args.htmlDom, src) },
        propName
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
