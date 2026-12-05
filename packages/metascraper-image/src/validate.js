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
  value === '' ||
  (isDataUri(value)
    ? isPlaceholderDataUri(value)
    : isRejectedUrl(value, baseUrl, options))

const createImageValidator =
  ({ image, isPlaceholderUrl, maxLength = Infinity }) =>
    (value, { url: baseUrl } = {}) => {
      if (typeof value !== 'string') return undefined
      const candidate = value.trim()
      return isRejected(candidate, baseUrl, { isPlaceholderUrl, maxLength })
        ? undefined
        : image(candidate, { url: baseUrl })
    }

module.exports = { createImageValidator }
