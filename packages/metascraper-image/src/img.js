'use strict'

const { imageExtensions } = require('@metascraper/helpers')

const { MAX_PIXEL_SIZE, isDataUri } = require('./placeholder')

const LAZY_SOURCE_ATTRIBUTES = ['data-src', 'data-lazy-src', 'data-original']

const LAZY_SRCSET_ATTRIBUTES = ['data-srcset', 'data-lazy-srcset']

const HIDDEN_VALUES = {
  display: new Set(['none']),
  visibility: new Set(['hidden', 'collapse'])
}

const IMPORTANT = 'important'

const TEMPLATE_OR_WHITESPACE = /[\s{}]/

const URL_SUFFIX = /[?#]/

const IMAGE_EXTENSIONS = new Set(
  Object.keys(imageExtensions).map(extension => extension.toLowerCase())
)

const PIXEL_UNIT = 'px'

const declarationOf = text => {
  const colon = text.indexOf(':')
  if (colon === -1) return
  const property = text.slice(0, colon).trim().toLowerCase()
  const value = text
    .slice(colon + 1)
    .trim()
    .toLowerCase()
  const bang = value.lastIndexOf('!')
  const important = bang !== -1 && value.slice(bang + 1).trim() === IMPORTANT
  return {
    property,
    value: important ? value.slice(0, bang).trimEnd() : value,
    important
  }
}

const effectiveValuesOf = style => {
  const effective = new Map()
  for (const text of style.split(';')) {
    const declaration = declarationOf(text)
    if (declaration === undefined) continue
    const current = effective.get(declaration.property)
    if (current?.important && !declaration.important) continue
    effective.set(declaration.property, declaration)
  }
  return effective
}

const isHiddenByStyle = style => {
  if (style === undefined) return false
  const effective = effectiveValuesOf(style)
  return Object.entries(HIDDEN_VALUES).some(([property, hiddenValues]) =>
    hiddenValues.has(effective.get(property)?.value)
  )
}

const isDigit = char => char >= '0' && char <= '9'

const isDimension = value => {
  let digits = 0
  for (const char of value) {
    if (isDigit(char)) digits++
    else if (char !== '.') return false
  }
  return digits > 0
}

const isInteger = value => [...value].every(isDigit)

const skipDigits = (value, index) => {
  while (index < value.length && isDigit(value[index])) index++
  return index
}

const isValidFloat = value => {
  let index = value[0] === '-' ? 1 : 0
  const integerEnd = skipDigits(value, index)
  let hasDigits = integerEnd > index
  index = integerEnd
  if (value[index] === '.') {
    const fractionEnd = skipDigits(value, index + 1)
    if (fractionEnd === index + 1) return false
    hasDigits = true
    index = fractionEnd
  }
  if (!hasDigits) return false
  if (value[index] === 'e' || value[index] === 'E') {
    index++
    if (value[index] === '-' || value[index] === '+') index++
    index = skipDigits(value, index)
  }
  return index === value.length
}

const isDensity = value => isValidFloat(value) && Number(value) >= 0

const pixelSizeOf = value => {
  let size = value.trim()
  if (size.slice(-PIXEL_UNIT.length).toLowerCase() === PIXEL_UNIT) {
    size = size.slice(0, -PIXEL_UNIT.length).trimEnd()
  }
  return isDimension(size) ? Number(size) : undefined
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

module.exports = { findImgSource, isInvisible }
