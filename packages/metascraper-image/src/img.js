'use strict'

const { MAX_PIXEL_SIZE, isDataUri } = require('./placeholder')

const LAZY_SOURCE_ATTRIBUTES = ['data-src', 'data-lazy-src', 'data-original']

const LAZY_SRCSET_ATTRIBUTES = ['data-srcset', 'data-lazy-srcset']

const HIDDEN_STYLE =
  /(?:^|;)\s*(?:display\s*:\s*none|visibility\s*:\s*hidden)\s*(?:!important\s*)?(?:;|$)/i

const TEMPLATE_OR_WHITESPACE = /[\s{}]/

const IMAGE_EXTENSION = /\.(?:avif|gif|jpe?g|png|svg|webp)(?:[?#]|$)/i

const PIXEL_LENGTH = /^\s*(\d*\.?\d+)\s*(?:px)?\s*$/i

const isHiddenByStyle = style => style !== undefined && HIDDEN_STYLE.test(style)

const isSizeAttributeTiny = value => {
  const length = value === undefined ? null : PIXEL_LENGTH.exec(value)
  return length !== null && Number(length[1]) <= MAX_PIXEL_SIZE
}

const isTrackingPixel = el =>
  isSizeAttributeTiny(el.attr('width')) &&
  isSizeAttributeTiny(el.attr('height'))

const isInvisible = el =>
  el.attr('hidden') !== undefined || isHiddenByStyle(el.attr('style'))

const ASCII_WHITESPACE = new Set([' ', '\t', '\n', '\f', '\r'])

const isSrcsetSeparator = char => char === ',' || ASCII_WHITESPACE.has(char)

const skipSeparators = (srcset, index) => {
  while (index < srcset.length && isSrcsetSeparator(srcset[index])) index++
  return index
}

const readUntilWhitespace = (srcset, index) => {
  while (index < srcset.length && !ASCII_WHITESPACE.has(srcset[index])) index++
  return index
}

const skipDescriptors = (srcset, index) => {
  let depth = 0
  while (index < srcset.length) {
    const char = srcset[index++]
    if (char === '(') depth++
    else if (char === ')' && depth > 0) depth--
    else if (char === ',' && depth === 0) break
  }
  return index
}

const trimTrailingCommas = (srcset, start, end) => {
  while (end > start && srcset[end - 1] === ',') end--
  return end
}

const isUrlLike = value =>
  !TEMPLATE_OR_WHITESPACE.test(value) &&
  (value.includes('/') || IMAGE_EXTENSION.test(value))

const isLinkedUrl = value =>
  value !== undefined && !isDataUri(value) && isUrlLike(value.trim())

const firstLinkedSrcsetUrl = srcset => {
  if (srcset === undefined) return
  let index = skipSeparators(srcset, 0)
  while (index < srcset.length) {
    const start = index
    index = readUntilWhitespace(srcset, index)
    const end = trimTrailingCommas(srcset, start, index)
    if (end === index) index = skipDescriptors(srcset, index)
    const candidate = srcset.slice(start, end)
    if (isLinkedUrl(candidate)) return candidate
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
    const value = firstLinkedSrcsetUrl(el.attr(attribute))
    const image = value === undefined ? undefined : toImageUrl(value)
    if (image) return image
  }
}

const findSource = (el, toImageUrl) => {
  const src = el.attr('src')
  const srcset = () => {
    const value = firstLinkedSrcsetUrl(el.attr('srcset'))
    return value === undefined ? undefined : toImageUrl(value)
  }
  if (isDataSource(src)) {
    return findLazySource(el, toImageUrl) ?? srcset() ?? toImageUrl(src)
  }
  return toImageUrl(src) ?? findLazySource(el, toImageUrl) ?? srcset()
}

const createImgSource = toImageUrl => (el, url) =>
  isTrackingPixel(el)
    ? undefined
    : findSource(el, value => toImageUrl(value, url))

module.exports = { createImgSource, isInvisible }
