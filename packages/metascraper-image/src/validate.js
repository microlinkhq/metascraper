'use strict'

const { isDataUri, isPlaceholderDataUri } = require('./placeholder')
const { isMediaPathname } = require('./media')

const resolveUrl = (value, baseUrl) => {
  try {
    return new URL(value, baseUrl || undefined)
  } catch (_) {}
}

const isRejectedUrl = (value, baseUrl, { isPlaceholderUrl, maxLength }) => {
  if (value.length > maxLength) return true
  const resolved = resolveUrl(value, baseUrl)
  return (
    resolved === undefined ||
    isMediaPathname(resolved.pathname) ||
    isPlaceholderUrl(resolved)
  )
}

const isRejected = (value, baseUrl, options) =>
  value.trim() === '' ||
  (isDataUri(value)
    ? isPlaceholderDataUri(value)
    : isRejectedUrl(value, baseUrl, options))

const createImageValidator =
  ({ isPlaceholderUrl, maxLength = Infinity }) =>
    (value, baseUrl, image) =>
      typeof value !== 'string' ||
    isRejected(value.trim(), baseUrl, { isPlaceholderUrl, maxLength })
        ? undefined
        : image(value, { url: baseUrl })

module.exports = { createImageValidator }
