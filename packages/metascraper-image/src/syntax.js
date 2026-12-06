'use strict'

const ASCII_WHITESPACE = new Set([' ', '\t', '\n', '\f', '\r'])

const isDigit = char => char >= '0' && char <= '9'

const isInteger = value => [...value].every(isDigit)

const skipDigits = (value, index) => {
  while (index < value.length && isDigit(value[index])) index++
  return index
}

const skipAsciiWhitespace = (value, index) => {
  while (index < value.length && ASCII_WHITESPACE.has(value[index])) index++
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

module.exports = {
  ASCII_WHITESPACE,
  isInteger,
  isValidFloat,
  skipAsciiWhitespace,
  skipDigits
}
