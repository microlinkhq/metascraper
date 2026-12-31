'use strict'

const { iso6393To1: iso6393 } = require('iso-639-3/iso6393-to-1.js')
const { iso6393To2B } = require('iso-639-3/iso6393-to-2b.js')
const condenseWhitespace = require('condense-whitespace').default
const capitalize = require('microsoft-capitalize')
const {
  flow,
  isEmpty,
  isString,
  lte,
  replace,
  size,
  toLower
} = require('lodash')

const smartquotes = require('./smartquotes')
const { isUrl } = require('./url')

const REGEX_BY = /^[\s\n]*by[\s\n]+|@[\s\n]*/i

const REGEX_LOCATION = /^[A-Z\s]+\s[-—–]\s/

const REGEX_TITLE_SEPARATOR = /^[^|\-/•—]+/

const REGEX_LANG_SEPARATOR = /[^\p{L}\p{M}]/u

const AUTHOR_MAX_LENGTH = 128

const iso6393Values = Object.values(iso6393)

const iso6392B = Object.fromEntries(
  Object.entries(iso6393To2B).map(([code, bibliographic]) => [
    bibliographic,
    iso6393[code]
  ])
)

const toTitle = str =>
  capitalize(str, [
    'CLI',
    'API',
    'HTTP',
    'HTTPS',
    'JSX',
    'DNS',
    'URL',
    'CI',
    'CDN',
    'package.json',
    'GitHub',
    'GitLab',
    'CSS',
    'JS',
    'JavaScript',
    'TypeScript',
    'HTML',
    'WordPress',
    'Node.js'
  ])

const removeLocation = value => replace(value, REGEX_LOCATION, '')

const removeBy = flow([
  value => value.replace(REGEX_BY, ''),
  condenseWhitespace
])

const removeSeparator = title =>
  condenseWhitespace((REGEX_TITLE_SEPARATOR.exec(title) || [])[0] || title)

const createTitle = flow([condenseWhitespace, smartquotes])

const titleize = (src, opts = {}) => {
  let title = createTitle(src)
  if (opts.removeBy) title = removeBy(title)
  if (opts.removeSeparator) title = removeSeparator(title)
  if (opts.capitalize) title = toTitle(title)
  return title
}

const isAuthor = (str, opts = { relative: false }) =>
  !isUrl(str, opts) &&
  !isEmpty(str) &&
  isString(str) &&
  lte(size(str), AUTHOR_MAX_LENGTH)

const toAuthor = (str, { removeBy = true, ...opts } = {}) =>
  titleize(str, { removeBy, ...opts })

const author = (value, opts) =>
  isAuthor(value) ? toAuthor(value, opts) : undefined

const toDescription = (
  str,
  { truncateLength = Number.MAX_SAFE_INTEGER, ellipsis = '…', ...opts } = {}
) => {
  let truncated = str.slice(0, truncateLength)
  if (truncated.length < str.length) truncated = truncated.trim() + ellipsis
  return titleize(removeLocation(truncated), opts).replace(
    /\s?\.\.\.?$/,
    ellipsis
  )
}

const description = (value, opts) =>
  isString(value) ? toDescription(value, opts) : undefined

const publisher = value =>
  isString(value) ? condenseWhitespace(value) : undefined

const title = (value, { removeSeparator = false, ...opts } = {}) =>
  isString(value) ? titleize(value, { removeSeparator, ...opts }) : undefined

const lang = input => {
  if (isEmpty(input) || !isString(input)) return
  const [key] = toLower(condenseWhitespace(input)).split(
    REGEX_LANG_SEPARATOR,
    1
  )
  if (key.length === 3) return iso6393[key] || iso6392B[key]
  const code = key.substring(0, 2)
  return iso6393Values.includes(code) ? code : undefined
}

module.exports = {
  author,
  description,
  isAuthor,
  iso6393,
  lang,
  publisher,
  title,
  titleize
}
