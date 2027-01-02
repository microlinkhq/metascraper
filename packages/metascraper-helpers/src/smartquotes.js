'use strict'

const LEFT_SINGLE = '\u2018'

const RIGHT_SINGLE = '\u2019'

const ABBREVIATED_YEAR_DIGITS = 2

const isDigit = char => char >= '0' && char <= '9'

const isAsciiLetter = char =>
  (char >= 'a' && char <= 'z') || (char >= 'A' && char <= 'Z')

const isAbbreviatedYearStart = (str, index) =>
  isDigit(str[index + 1]) && isDigit(str[index + 2])

const lastClosingQuoteBefore = (str, from, to) => {
  for (
    let index = str.lastIndexOf(LEFT_SINGLE, to - 1);
    index >= from;
    index = str.lastIndexOf(LEFT_SINGLE, index - 1)
  ) {
    if (!isDigit(str[index + 1])) return index
  }
  return -1
}

const matchAbbreviatedYear = (str, start) => {
  const yearEnd = start + 1 + ABBREVIATED_YEAR_DIGITS
  const closing = str.indexOf(RIGHT_SINGLE, yearEnd)
  if (closing === -1) return { matched: true, resumeAt: str.length }
  if (isAsciiLetter(str[closing + 1])) {
    return { matched: true, resumeAt: closing + 2 }
  }
  const quote = lastClosingQuoteBefore(str, yearEnd, closing)
  if (quote === -1) return { matched: false, resumeAt: closing }
  return { matched: true, resumeAt: quote + 2 }
}

const abbreviatedYears = str => {
  let output = ''
  let copied = 0
  let index = str.indexOf(LEFT_SINGLE)
  while (index !== -1) {
    let resumeAt = index + 1
    if (isAbbreviatedYearStart(str, index)) {
      const match = matchAbbreviatedYear(str, index)
      if (match.matched) {
        output += str.slice(copied, index) + RIGHT_SINGLE
        copied = index + 1
      }
      resumeAt = match.resumeAt
    }
    index = str.indexOf(LEFT_SINGLE, resumeAt)
  }
  return output + str.slice(copied)
}

const REGEX_NON_ASCII_LETTER = /[¿¡]|(?![a-z])\p{L}/iu

const SPACELESS_SCRIPTS = [
  'Han',
  'Hiragana',
  'Katakana',
  'Thai',
  'Lao',
  'Khmer',
  'Myanmar'
]

const toScriptProperty = script => `\\p{scx=${script}}`

const SPACELESS = `[${SPACELESS_SCRIPTS.map(toScriptProperty).join('')}]`

const REGEX_DOUBLE_QUOTE = /["\u201c\u201d\u201e]/g

const REGEX_AFTER_WORD = /(?<=[\p{L}\p{M}\p{N}_])"/uy

const REGEX_AFTER_DIGIT = /(?<=\d)"/y

const REGEX_TOUCHES_SPACELESS = new RegExp(
  `(?<=${SPACELESS}\\p{M}*)"|(?<=\\p{L}\\p{M}*)"(?=${SPACELESS})`,
  'uy'
)

const REGEX_BEFORE_QUOTATION = /"(?=[\p{L}\p{N}\p{S}\p{Ps}\p{Pi}¿¡#@…])/uy

const REGEX_BEFORE_TEXT = /"(?=\S)/y

const REGEX_AT_BOUNDARY = /(?<=[\s\p{Ps}\p{Pi}])"/uy

const matchesAt = (regex, str, index) => {
  regex.lastIndex = index
  return regex.test(str)
}

const opensQuotation = (str, index, { hasPartner, hasSkippedQuote }) => {
  const follower = hasPartner ? REGEX_BEFORE_TEXT : REGEX_BEFORE_QUOTATION
  if (!matchesAt(follower, str, index)) return false
  if (matchesAt(REGEX_AT_BOUNDARY, str, index)) return true
  if (hasSkippedQuote && !hasPartner) return false
  return (
    !matchesAt(REGEX_AFTER_WORD, str, index) ||
    matchesAt(REGEX_TOUCHES_SPACELESS, str, index)
  )
}

const quotations = str => {
  if (!REGEX_NON_ASCII_LETTER.test(str)) return str
  let openedBy = ''
  let hasSkippedQuote = false
  let laterStraightQuotes = str.split('"').length - 1
  return str.replace(REGEX_DOUBLE_QUOTE, (quote, index) => {
    if (quote === '\u201e') {
      openedBy = quote
      return quote
    }
    if (quote === '\u201c') {
      openedBy = openedBy === '\u201e' ? '' : quote
      return quote
    }
    if (quote === '"') laterStraightQuotes -= 1
    const isClosing = openedBy !== ''
    openedBy = ''
    if (quote === '\u201d') return quote
    if (isClosing) return '\u201d'
    const hasPartner = laterStraightQuotes % 2 === 1
    if (opensQuotation(str, index, { hasPartner, hasSkippedQuote })) {
      openedBy = quote
      hasSkippedQuote = false
      return '\u201c'
    }
    hasSkippedQuote = true
    return matchesAt(REGEX_AFTER_DIGIT, str, index) ? '\u2033' : quote
  })
}

const REPLACEMENTS = [
  [/'''/g, '\u2034'],
  quotations,
  [/(\W|^)"(\w)/g, '$1\u201c$2'],
  [/(\u201c[^\u201c"]*)"([^"]*$|[^\u201c"]*\u201c)/g, '$1\u201d$2'],
  [/([^0-9])"/g, '$1\u201d'],
  [/''/g, '\u2033'],
  [/(\W|^)'(\S)/g, '$1\u2018$2'],
  [/([a-z0-9])'([a-z])/gi, '$1\u2019$2'],
  abbreviatedYears,
  [/((\u2018[^\u2018']*)|[a-z])'([^0-9]|$)/gi, '$1\u2019$3'],
  [
    /(\B|^)\u2018(?=([^\u2018\u2019]*\u2019\b)*([^\u2018\u2019]*\B\W[\u2018\u2019]\b|[^\u2018\u2019]*$))/gi,
    '$1\u2019'
  ],
  [/"/g, '\u2033'],
  [/'/g, '\u2032']
]

const applyReplacement = (str, replacement) =>
  typeof replacement === 'function'
    ? replacement(str)
    : str.replace(replacement[0], replacement[1])

module.exports = str => REPLACEMENTS.reduce(applyReplacement, str)
