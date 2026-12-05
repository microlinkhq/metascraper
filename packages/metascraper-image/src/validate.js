'use strict'

const {
  hasLowercaseDataScheme,
  isDataUri,
  isPlaceholderDataUri
} = require('./placeholder')
const { isMediaPathname } = require('./media')

const resolveUrl = (value, baseUrl) => {
  try {
    return new URL(value, baseUrl || undefined)
  } catch (_) {}
}

const isRejectedUrl = (value, baseUrl, { isPlaceholderUrl, maxLength }) => {
  const resolved = resolveUrl(value, baseUrl)
  return (
    resolved === undefined ||
    resolved.href.length > maxLength ||
    isMediaPathname(resolved.pathname) ||
    isPlaceholderUrl(resolved)
  )
}

const isRejectedDataUri = (value, { maxLength }) =>
  isPlaceholderDataUri(value) ||
  (!hasLowercaseDataScheme(value) && value.length > maxLength)

const isRejected = (value, baseUrl, options) =>
  value === '' ||
  (isDataUri(value)
    ? isRejectedDataUri(value, options)
    : isRejectedUrl(value, baseUrl, options))

const createImageValidator =
  ({ isPlaceholderUrl, maxLength = Infinity }) =>
    (value, baseUrl, image) =>
      typeof value !== 'string' ||
    isRejected(value.trim(), baseUrl, { isPlaceholderUrl, maxLength })
        ? undefined
        : image(value, { url: baseUrl })

module.exports = { createImageValidator }
