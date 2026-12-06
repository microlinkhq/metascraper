'use strict'

const {
  hasLowercaseDataScheme,
  isDataUri,
  isImageDataUri,
  isPlaceholderDataUri
} = require('./placeholder')
const { isMediaPathname } = require('./media')

const parseUrl = (value, baseUrl) => {
  try {
    return new URL(value, baseUrl)
  } catch (_) {}
}

const resolveUrl = (value, baseUrl) => {
  const resolved = parseUrl(value, baseUrl) ?? parseUrl(value)
  if (resolved === undefined) return
  resolved.username = ''
  resolved.password = ''
  return resolved
}

const WEB_PROTOCOLS = new Set(['http:', 'https:'])

const isRejectedUrl = (value, baseUrl, { isPlaceholderUrl, maxLength }) => {
  const resolved = resolveUrl(value, baseUrl)
  return (
    resolved === undefined ||
    !WEB_PROTOCOLS.has(resolved.protocol) ||
    resolved.href.length > maxLength ||
    isMediaPathname(resolved.pathname) ||
    isPlaceholderUrl(resolved)
  )
}

const isRejectedDataUri = (value, { maxLength }) =>
  !isImageDataUri(value) ||
  isPlaceholderDataUri(value) ||
  (!hasLowercaseDataScheme(value) && value.length > maxLength)

const isUrlPadding = value => value <= ' '

const stripUrlPadding = value => {
  let start = 0
  let end = value.length
  while (start < end && isUrlPadding(value[start])) start++
  while (end > start && isUrlPadding(value[end - 1])) end--
  return value.slice(start, end)
}

const isPaddedOrBlank = url => url === '' || url.trim() !== url

const isRejected = (value, baseUrl, options) => {
  const url = stripUrlPadding(value)
  if (isPaddedOrBlank(url)) return true
  return isDataUri(url)
    ? isRejectedDataUri(url, options)
    : isRejectedUrl(url, baseUrl, options)
}

const createImageValidator =
  ({ isPlaceholderUrl, maxLength = Infinity }) =>
    (value, baseUrl, image) =>
      typeof value !== 'string' ||
    isRejected(value, baseUrl, { isPlaceholderUrl, maxLength })
        ? undefined
        : image(value, { url: baseUrl })

module.exports = { createImageValidator }
