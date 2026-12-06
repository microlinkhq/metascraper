'use strict'

const { MAX_PIXEL_SIZE } = require('./placeholder')
const {
  ASCII_WHITESPACE,
  isValidFloat,
  skipAsciiWhitespace,
  skipDigits
} = require('./syntax')

const HIDDEN_VALUES = {
  display: new Set(['none']),
  visibility: new Set(['hidden', 'collapse'])
}

const IMPORTANT = 'important'

const UNTIL_FOUND = 'until-found'

const PIXEL_UNIT = 'px'

const PERCENT = '%'

const COMMENT_START = '/*'

const COMMENT_END = '*/'

const ESCAPE = '\\'

const HEX_DIGIT = /^[0-9a-f]$/i

const MAX_HEX_ESCAPE_LENGTH = 6

const MAX_CODE_POINT = 0x10ffff

const REPLACEMENT_CHARACTER = '�'

const UNMEASURED = Infinity

const AUTO = 'auto'

const NONE = 'none'

const CSS_FUNCTION_START = '('

const CSS_WHITESPACE = /\s+/

const GLOBAL_KEYWORDS = [
  'inherit',
  'initial',
  'unset',
  'revert',
  'revert-layer'
]

const DISPLAY_KEYWORDS = new Set([
  'none',
  'contents',
  'block',
  'inline',
  'run-in',
  'flow',
  'flow-root',
  'table',
  'flex',
  'grid',
  'ruby',
  'math',
  'list-item',
  'inline-block',
  'inline-table',
  'inline-flex',
  'inline-grid',
  'table-row-group',
  'table-header-group',
  'table-footer-group',
  'table-row',
  'table-cell',
  'table-column-group',
  'table-column',
  'table-caption',
  'ruby-base',
  'ruby-text',
  'ruby-base-container',
  'ruby-text-container',
  '-webkit-box',
  '-webkit-inline-box',
  '-webkit-flex',
  '-webkit-inline-flex',
  '-moz-box',
  '-moz-inline-box',
  '-ms-flexbox',
  '-ms-inline-flexbox',
  '-ms-grid',
  '-ms-inline-grid',
  ...GLOBAL_KEYWORDS
])

const withoutComments = style => {
  let result = ''
  let index = 0
  while (index < style.length) {
    const start = style.indexOf(COMMENT_START, index)
    if (start === -1) return result + style.slice(index)
    result += style.slice(index, start)
    const end = style.indexOf(COMMENT_END, start + COMMENT_START.length)
    if (end === -1) return result
    index = end + COMMENT_END.length
  }
  return result
}

const isHexDigit = char => char !== undefined && HEX_DIGIT.test(char)

const characterOf = codePoint =>
  codePoint > MAX_CODE_POINT
    ? REPLACEMENT_CHARACTER
    : String.fromCodePoint(codePoint)

const readEscape = (text, index) => {
  let end = index
  while (end - index < MAX_HEX_ESCAPE_LENGTH && isHexDigit(text[end])) end++
  if (end === index) return { character: text[index] ?? '', end: index + 1 }
  const character = characterOf(parseInt(text.slice(index, end), 16))
  return { character, end: ASCII_WHITESPACE.has(text[end]) ? end + 1 : end }
}

const unescape = text => {
  let result = ''
  let index = 0
  while (index < text.length) {
    const escape = text.indexOf(ESCAPE, index)
    if (escape === -1) return result + text.slice(index)
    const { character, end } = readEscape(text, escape + 1)
    result += text.slice(index, escape) + character
    index = end
  }
  return result
}

const indexOfUnescaped = (text, char, from) => {
  for (let index = from; index < text.length; index++) {
    if (text[index] === ESCAPE) index++
    else if (text[index] === char) return index
  }
  return -1
}

const splitUnescaped = (text, separator) => {
  const parts = []
  let start = 0
  let end = indexOfUnescaped(text, separator, start)
  while (end !== -1) {
    parts.push(text.slice(start, end))
    start = end + 1
    end = indexOfUnescaped(text, separator, start)
  }
  parts.push(text.slice(start))
  return parts
}

const normalize = text => unescape(text).trim().toLowerCase()

const declarationOf = text => {
  const colon = indexOfUnescaped(text, ':', 0)
  if (colon === -1) return
  const value = normalize(text.slice(colon + 1))
  const bang = value.lastIndexOf('!')
  const important = bang !== -1 && value.slice(bang + 1).trim() === IMPORTANT
  return {
    property: normalize(text.slice(0, colon)),
    value: important ? value.slice(0, bang).trimEnd() : value,
    important
  }
}

const attributePixelsOf = value => {
  const start = skipAsciiWhitespace(value, 0)
  let end = skipDigits(value, start)
  if (end === start) return
  if (value[end] === '.') end = skipDigits(value, end + 1)
  if (value[end] === PERCENT) return
  return Number(value.slice(start, end))
}

const isUnitCharacter = char => (char >= 'a' && char <= 'z') || char === PERCENT

const unitStartOf = value => {
  let index = value.length
  while (index > 0 && isUnitCharacter(value[index - 1])) index--
  return index
}

const stylePixelsOf = value => {
  const unitStart = unitStartOf(value)
  const unit = value.slice(unitStart)
  const number = value.slice(value[0] === '+' ? 1 : 0, unitStart)
  if (!isValidFloat(number)) return
  const pixels = Number(number)
  if (pixels < 0) return
  if (unit === PIXEL_UNIT) return pixels
  if (unit === '') return pixels === 0 ? pixels : undefined
  return LENGTH_UNITS.has(unit) ? UNMEASURED : undefined
}

const SIZING_KEYWORDS = [
  'min-content',
  'max-content',
  'fit-content',
  'stretch',
  '-webkit-fill-available',
  '-moz-available',
  ...GLOBAL_KEYWORDS
]

const PREFERRED_SIZE_KEYWORDS = new Set([AUTO, ...SIZING_KEYWORDS])

const MAXIMUM_SIZE_KEYWORDS = new Set([NONE, ...SIZING_KEYWORDS])

const LENGTH_UNITS = new Set([
  '%',
  'em',
  'rem',
  'ex',
  'rex',
  'ch',
  'rch',
  'ic',
  'ric',
  'cap',
  'rcap',
  'lh',
  'rlh',
  'vw',
  'vh',
  'vi',
  'vb',
  'vmin',
  'vmax',
  'svw',
  'svh',
  'svi',
  'svb',
  'svmin',
  'svmax',
  'lvw',
  'lvh',
  'lvi',
  'lvb',
  'lvmin',
  'lvmax',
  'dvw',
  'dvh',
  'dvi',
  'dvb',
  'dvmin',
  'dvmax',
  'cqw',
  'cqh',
  'cqi',
  'cqb',
  'cqmin',
  'cqmax',
  'cm',
  'mm',
  'q',
  'in',
  'pt',
  'pc'
])

const VISIBILITY_KEYWORDS = new Set([
  'visible',
  'hidden',
  'collapse',
  ...GLOBAL_KEYWORDS
])

const isCssFunction = value => value.includes(CSS_FUNCTION_START)

const isSizeValue = keywords => value =>
  keywords.has(value) || stylePixelsOf(value) !== undefined

const isPreferredSize = isSizeValue(PREFERRED_SIZE_KEYWORDS)

const isMaximumSize = isSizeValue(MAXIMUM_SIZE_KEYWORDS)

const VALUE_IS_VALID = new Map([
  [
    'display',
    value =>
      value
        .split(CSS_WHITESPACE)
        .every(keyword => DISPLAY_KEYWORDS.has(keyword))
  ],
  ['visibility', value => VISIBILITY_KEYWORDS.has(value)],
  ['width', isPreferredSize],
  ['height', isPreferredSize],
  ['min-width', isPreferredSize],
  ['min-height', isPreferredSize],
  ['max-width', isMaximumSize],
  ['max-height', isMaximumSize]
])

const isValidDeclaration = ({ property, value }) => {
  const isValid = VALUE_IS_VALID.get(property)
  return isValid !== undefined && (isCssFunction(value) || isValid(value))
}

const styleOf = el => {
  const effective = new Map()
  const style = el.attr('style')
  if (style === undefined) return effective
  for (const text of splitUnescaped(withoutComments(style), ';')) {
    const declaration = declarationOf(text)
    if (declaration === undefined || !isValidDeclaration(declaration)) continue
    const current = effective.get(declaration.property)
    if (current?.important && !declaration.important) continue
    effective.set(declaration.property, declaration)
  }
  return effective
}

const declaredPixelsOf = (style, property) => {
  const declared = style.get(property)
  if (declared === undefined) return
  return stylePixelsOf(declared.value) ?? UNMEASURED
}

const preferredSizeOf = (el, style, dimension) => {
  const styled = declaredPixelsOf(style, dimension)
  if (styled !== undefined) return styled
  const attribute = el.attr(dimension)
  return attribute === undefined ? undefined : attributePixelsOf(attribute)
}

const minimumSizeOf = (style, dimension) => {
  const property = `min-${dimension}`
  if (style.get(property)?.value === AUTO) return 0
  return declaredPixelsOf(style, property) ?? 0
}

const sizeOf = (el, style, dimension) => {
  const preferred = preferredSizeOf(el, style, dimension) ?? UNMEASURED
  const maximum = declaredPixelsOf(style, `max-${dimension}`) ?? UNMEASURED
  const minimum = minimumSizeOf(style, dimension)
  return Math.max(minimum, Math.min(preferred, maximum))
}

const isTiny = size => size <= MAX_PIXEL_SIZE

const isTrackingPixel = el => {
  const style = styleOf(el)
  return (
    isTiny(sizeOf(el, style, 'width')) && isTiny(sizeOf(el, style, 'height'))
  )
}

const isHiddenByAttribute = (hidden, style) =>
  hidden !== undefined &&
  (hidden.toLowerCase() === UNTIL_FOUND || !style.has('display'))

const isHiddenByStyle = style =>
  Object.entries(HIDDEN_VALUES).some(([property, hiddenValues]) =>
    hiddenValues.has(style.get(property)?.value)
  )

const isInvisible = el => {
  const style = styleOf(el)
  return (
    isHiddenByAttribute(el.get(0).attribs.hidden, style) ||
    isHiddenByStyle(style)
  )
}

module.exports = { isInvisible, isTrackingPixel }
