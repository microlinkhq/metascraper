'use strict'

const { imageExtensions } = require('@metascraper/helpers')

const { isDataUri } = require('./placeholder')
const { ASCII_WHITESPACE, isInteger, isValidFloat } = require('./syntax')
const { isTrackingPixel } = require('./visibility')

const LAZY_SOURCE_ATTRIBUTES = ['data-src', 'data-lazy-src', 'data-original']

const LAZY_SRCSET_ATTRIBUTES = ['data-srcset', 'data-lazy-srcset']

const TEMPLATE_OR_WHITESPACE = /[\s{}]/

const URL_SUFFIX = /[?#]/

const IMAGE_EXTENSIONS = new Set(
  Object.keys(imageExtensions).map(extension => extension.toLowerCase())
)

const isDensity = value => isValidFloat(value) && Number(value) >= 0

const isSrcsetSeparator = char => char === ',' || ASCII_WHITESPACE.has(char)

const skipSeparators = (srcset, index) => {
  while (index < srcset.length && isSrcsetSeparator(srcset[index])) index++
  return index
}

const readUntilWhitespace = (srcset, index) => {
  while (index < srcset.length && !ASCII_WHITESPACE.has(srcset[index])) index++
  return index
}

const readDescriptorsEnd = (srcset, index) => {
  let inParens = false
  for (; index < srcset.length; index++) {
    const char = srcset[index]
    if (char === '(') inParens = true
    else if (char === ')') inParens = false
    else if (char === ',' && !inParens) break
  }
  return index
}

const descriptorTokensOf = text => {
  const tokens = []
  let token = ''
  for (const char of text) {
    if (!ASCII_WHITESPACE.has(char)) token += char
    else if (token) {
      tokens.push(token)
      token = ''
    }
  }
  if (token) tokens.push(token)
  return tokens
}

const DESCRIPTOR_VALUE_IS_VALID = {
  w: value => isInteger(value) && Number(value) > 0,
  h: value => isInteger(value) && Number(value) > 0,
  x: isDensity
}

const areValidDescriptors = text => {
  const kinds = new Set()
  for (const token of descriptorTokensOf(text)) {
    const kind = token[token.length - 1]
    const isValidValue = DESCRIPTOR_VALUE_IS_VALID[kind]
    if (isValidValue === undefined || kinds.has(kind)) return false
    if (!isValidValue(token.slice(0, -1))) return false
    kinds.add(kind)
  }
  if (kinds.has('x') && kinds.has('w')) return false
  return !kinds.has('h') || kinds.has('w')
}

const trimTrailingCommas = (srcset, start, end) => {
  while (end > start && srcset[end - 1] === ',') end--
  return end
}

const isImageFilename = value => {
  const filename = value.split(URL_SUFFIX, 1)[0]
  const dot = filename.lastIndexOf('.')
  return (
    dot !== -1 && IMAGE_EXTENSIONS.has(filename.slice(dot + 1).toLowerCase())
  )
}

const isUrlLike = value =>
  !TEMPLATE_OR_WHITESPACE.test(value) &&
  (value.includes('/') || isImageFilename(value))

const isLinkedUrl = value => {
  if (value === undefined) return false
  const url = value.trim()
  return !isDataUri(url) && isUrlLike(url)
}

const findSrcsetImage = (srcset, toImageUrl) => {
  if (srcset === undefined) return
  let index = skipSeparators(srcset, 0)
  while (index < srcset.length) {
    const start = index
    index = readUntilWhitespace(srcset, index)
    const end = trimTrailingCommas(srcset, start, index)
    let hasValidDescriptors = true
    if (end === index) {
      const descriptorsEnd = readDescriptorsEnd(srcset, index)
      hasValidDescriptors = areValidDescriptors(
        srcset.slice(index, descriptorsEnd)
      )
      index = descriptorsEnd
    }
    const candidate = srcset.slice(start, end)
    const image =
      hasValidDescriptors && isLinkedUrl(candidate)
        ? toImageUrl(candidate)
        : undefined
    if (image) return image
    index = skipSeparators(srcset, index)
  }
}

const isDataSource = src => src !== undefined && isDataUri(src)

const findLazySource = (el, toImageUrl) => {
  for (const attribute of LAZY_SOURCE_ATTRIBUTES) {
    const value = el.attr(attribute)
    const image = isLinkedUrl(value) ? toImageUrl(value) : undefined
    if (image) return image
  }
  for (const attribute of LAZY_SRCSET_ATTRIBUTES) {
    const image = findSrcsetImage(el.attr(attribute), toImageUrl)
    if (image) return image
  }
}

const findSource = (el, toImageUrl) => {
  const src = el.attr('src')
  const srcset = () => findSrcsetImage(el.attr('srcset'), toImageUrl)
  if (isDataSource(src)) {
    return findLazySource(el, toImageUrl) ?? srcset() ?? toImageUrl(src)
  }
  return toImageUrl(src) ?? findLazySource(el, toImageUrl) ?? srcset()
}

const findImgSource = (el, toImageUrl) =>
  isTrackingPixel(el) ? undefined : findSource(el, toImageUrl)

module.exports = { findImgSource }
