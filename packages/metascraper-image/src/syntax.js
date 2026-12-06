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

const skipExponent = (value, index) => {
  if (value[index] !== 'e' && value[index] !== 'E') return index
  let digitsStart = index + 1
  if (value[digitsStart] === '-' || value[digitsStart] === '+') digitsStart++
  const digitsEnd = skipDigits(value, digitsStart)
  return digitsEnd === digitsStart ? -1 : digitsEnd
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
  return hasDigits && skipExponent(value, index) === value.length
}

module.exports = {
  ASCII_WHITESPACE,
  isInteger,
  isValidFloat,
  skipAsciiWhitespace,
  skipDigits
}
