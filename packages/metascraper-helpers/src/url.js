'use strict'

const isRelativeUrl = require('is-relative-url').default
const _normalizeUrl = require('normalize-url').default
const { isEmpty, isString } = require('lodash')
const dataUri = require('data-uri-utils')
const isUri = require('is-uri')
const { URL } = require('url')
const tldts = require('tldts')

const { urlRegexForTest } = require('./url-regex')

const REGEX_URL_TAB_OR_NEWLINE = /[\t\n\r]/g

const REGEX_WHITESPACE = /\s/g

const REGEX_BASE64_HEADER = /;base64$/i

const REGEX_STRINGIFIED_NULLISH = /^[\s\p{Cc}]*(?:undefined|null)[\s\p{Cc}]*$/u

const PARSE_URL_CACHE_SIZE = 1000

const parseUrlCache = new Map()

const parseUrl = url => {
  const parsed = parseUrlCache.get(url) ?? tldts.parse(url)
  parseUrlCache.delete(url)
  parseUrlCache.set(url, parsed)
  if (parseUrlCache.size > PARSE_URL_CACHE_SIZE) {
    parseUrlCache.delete(parseUrlCache.keys().next().value)
  }
  return parsed
}

parseUrl.cache = parseUrlCache

const isUrl = (url, { relative = false } = {}) =>
  relative ? isRelativeUrl(url) : urlRegexForTest.test(url)

const isUrlOnDomains = (url, domains) => {
  const hostname = tldts.getHostname(url)
  if (!hostname) return false
  return domains.some(
    domain => hostname === domain || hostname.endsWith(`.${domain}`)
  )
}

const urlObject = (...args) => {
  try {
    return new URL(...args)
  } catch (_) {
    return { toString: () => '' }
  }
}

const absoluteUrl = (baseUrl, relativePath) => {
  if (isEmpty(relativePath)) return urlObject(baseUrl).toString()
  return urlObject(relativePath, baseUrl).toString()
}

// https://url.spec.whatwg.org/#scheme-state
const protocol = url => {
  if (!isString(url)) return ''
  const { length } = url
  let start = 0
  while (start < length && url.charCodeAt(start) <= 0x20) start++
  const head = url.charCodeAt(start)
  let isLowerCased = head >= 0x61 && head <= 0x7a
  if (!isLowerCased && !(head >= 0x41 && head <= 0x5a)) return ''
  for (let index = start + 1; index < length; index++) {
    const code = url.charCodeAt(index)
    if (code === 0x3a) {
      const scheme = url.slice(start, index)
      return isLowerCased ? scheme : scheme.toLowerCase()
    }
    if (code >= 0x61 && code <= 0x7a) continue
    if (code >= 0x41 && code <= 0x5a) {
      isLowerCased = false
      continue
    }
    if (code >= 0x30 && code <= 0x39) continue
    if (code === 0x2b || code === 0x2d || code === 0x2e) continue
    // `mai\tlto:a@b` declares `mailto`
    if (code === 0x09 || code === 0x0a || code === 0x0d) {
      return protocol(url.replace(REGEX_URL_TAB_OR_NEWLINE, ''))
    }
    return ''
  }
  return ''
}

// `normalize-url` treats `+` as a space in query keys that have no `=`
// (CGI-style `?241+ful+HB1288+pdf`) and emits `%20`. Restore those pluses:
// they are delimiters, not encoded spaces.
const restoreCgiPlus = (original, normalized) => {
  const origMark = original.indexOf('?')
  const normMark = normalized.indexOf('?')
  if (origMark === -1 || normMark === -1) return normalized

  const origHash = original.indexOf('#', origMark)
  const origSearch = original.slice(
    origMark + 1,
    origHash === -1 ? undefined : origHash
  )
  if (!origSearch.includes('+')) return normalized

  const origByEncoded = new Map()
  for (const orig of origSearch.split('&')) {
    if (!orig.includes('=') && orig.includes('+')) {
      origByEncoded.set(orig.replaceAll('+', '%20'), orig)
    }
  }
  if (origByEncoded.size === 0) return normalized

  const normHash = normalized.indexOf('#', normMark)
  const normSearch = normalized.slice(
    normMark + 1,
    normHash === -1 ? undefined : normHash
  )
  let changed = false
  const restored = normSearch.split('&').map(norm => {
    const orig = origByEncoded.get(norm)
    if (!orig) return norm
    changed = true
    return orig
  })
  if (!changed) return normalized

  const hash = normHash === -1 ? '' : normalized.slice(normHash)
  return `${normalized.slice(0, normMark + 1)}${restored.join('&')}${hash}`
}

const sanetizeUrl = (url, opts) => {
  const normalized = _normalizeUrl(url, {
    stripWWW: false,
    sortQueryParameters: false,
    removeSingleSlash: false,
    removeTrailingSlash: false,
    ...opts
  })
  const queryStart = url.indexOf('?')
  return queryStart !== -1 && url.indexOf('+', queryStart) !== -1
    ? restoreCgiPlus(url, normalized)
    : normalized
}

const isStringifiedNullish = value =>
  isString(value) &&
  REGEX_STRINGIFIED_NULLISH.test(value.replace(REGEX_URL_TAB_OR_NEWLINE, ''))

const normalizeUrl = (baseUrl, relativePath, opts) => {
  if (isStringifiedNullish(relativePath)) return
  try {
    const absolute = absoluteUrl(baseUrl, relativePath)
    // normalize-url v9 no longer rejects `javascript:` URLs; keep them out
    if (protocol(absolute) === 'javascript') return undefined
    return sanetizeUrl(absolute, opts)
  } catch (_) {}
}

const trimEndC0OrSpace = value => {
  let end = value.length
  while (end > 0 && value.charCodeAt(end - 1) <= 0x20) end--
  return value.slice(0, end)
}

const sanitizeDataUri = value => {
  const commaIndex = value.indexOf(',')
  const header = value.slice(0, commaIndex)
  const data = trimEndC0OrSpace(value.slice(commaIndex + 1))
  const cleanData = REGEX_BASE64_HEADER.test(header)
    ? data.replace(REGEX_WHITESPACE, '')
    : data
      .replace(REGEX_URL_TAB_OR_NEWLINE, '')
      .replace(REGEX_WHITESPACE, encodeURIComponent)
  return `${header},${cleanData}`
}

const url = (value, { url = '' } = {}) => {
  if (!isString(value) || isEmpty(value)) return
  // `isUri` below accepts any scheme, so keep `javascript:` out here too
  if (protocol(value) === 'javascript') return

  const absoluteUrl = normalizeUrl(url, value)
  if (isUrl(absoluteUrl)) return absoluteUrl

  let sanitizedValue = value
  if (value.startsWith('data:')) {
    if (!dataUri.test(value)) return undefined
    sanitizedValue = sanitizeDataUri(value)
  }

  return isUri(sanitizedValue) ? sanitizedValue : undefined
}

module.exports = {
  absoluteUrl,
  isUrl,
  isUrlOnDomains,
  normalizeUrl,
  parseUrl,
  protocol,
  sanetizeUrl,
  url,
  urlObject
}
