'use strict'

const { MAX_PIXEL_SIZE, isDataUri } = require('./placeholder')

const LAZY_SOURCE_ATTRIBUTES = ['data-src', 'data-lazy-src', 'data-original']

const LAZY_SRCSET_ATTRIBUTES = ['data-srcset', 'data-lazy-srcset']

const HIDDEN_STYLE =
  /(?:^|;)\s*(?:display\s*:\s*none|visibility\s*:\s*hidden)\s*(?:!important\s*)?(?:;|$)/i

const TEMPLATE_OR_WHITESPACE = /[\s{}]/

const IMAGE_EXTENSION = /\.(?:avif|gif|jpe?g|png|svg|webp)(?:[?#]|$)/i

const PIXEL_UNIT = 'px'

const isHiddenByStyle = style => style !== undefined && HIDDEN_STYLE.test(style)

const isDigit = char => char >= '0' && char <= '9'

const isDecimal = value => {
  let digits = 0
  let dots = 0
  for (const char of value) {
    if (isDigit(char)) digits++
    else if (char === '.') dots++
    else return false
  }
  return digits > 0 && dots <= 1
}

const isInteger = value => value.length > 0 && [...value].every(isDigit)

const pixelSizeOf = value => {
  let size = value.trim()
  if (size.slice(-PIXEL_UNIT.length).toLowerCase() === PIXEL_UNIT) {
    size = size.slice(0, -PIXEL_UNIT.length).trimEnd()
  }
  return isDecimal(size) ? Number(size) : undefined
}

const isSizeAttributeTiny = value => {
  const size = value === undefined ? undefined : pixelSizeOf(value)
  return size !== undefined && size <= MAX_PIXEL_SIZE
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

const readDescriptorsEnd = (srcset, index) => {
  let depth = 0
  for (; index < srcset.length; index++) {
    const char = srcset[index]
    if (char === '(') depth++
    else if (char === ')' && depth > 0) depth--
    else if (char === ',' && depth === 0) break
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
  x: isDecimal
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
  if (kinds.has('x') && (kinds.has('w') || kinds.has('h'))) return false
  return !kinds.has('h') || kinds.has('w')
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

const createImgSource = toImageUrl => (el, url) =>
  isTrackingPixel(el)
    ? undefined
    : findSource(el, value => toImageUrl(value, url))

module.exports = { createImgSource, isInvisible }
