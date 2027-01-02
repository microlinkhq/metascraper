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

// The replacements below only know ASCII letters, so a double quote before any
// other letter ("Über", "Москва", "你好") would not open a quotation.
const REGEX_NON_ASCII_LETTER = /[¿¡]|(?![a-z])\p{L}/iu

// A quotation starts after something that isn't part of a word, or anywhere in
// the scripts that have no spaces between words. Inside a word of the others
// the quote is part of it, like in the Hebrew "צה"ל".
const REGEX_QUOTATION =
  /(?<=^|[^\p{L}\p{M}\p{N}_]|[\p{scx=Han}\p{scx=Hiragana}\p{scx=Katakana}\p{scx=Thai}])["\u201c](?=[\p{L}\p{N}\p{S}\p{Ps}\p{Pi}¿¡#@…])([^"\u201c\u201d]*)("?)/gu

// What is left after a digit isn't part of a quotation.
const REGEX_INCHES = /(?<=\d)"/g

const quotations = str =>
  REGEX_NON_ASCII_LETTER.test(str)
    ? str
      .replace(
        REGEX_QUOTATION,
        (_, text, closing) => `\u201c${text}${closing && '\u201d'}`
      )
      .replace(REGEX_INCHES, '\u2033')
    : str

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
