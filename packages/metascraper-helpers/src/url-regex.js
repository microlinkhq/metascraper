'use strict'

const ipRegex = require('ip-regex')
const tlds = require('tlds')

const loadRegExp = () => {
  if (process.env.METASCRAPER_RE2 !== 'true') return RegExp
  try {
    return require('re2')
  } catch {
    return RegExp
  }
}

const UrlRegExp = loadRegExp()

const LABEL_CHAR = '[a-z\\u00a1-\\uffff0-9]'

const HOST = `(?:${LABEL_CHAR}(?:[-_]*${LABEL_CHAR})*)`

const DOMAIN = `(?:\\.${LABEL_CHAR}(?:-*${LABEL_CHAR})*)*`

const TLD = `(?:\\.(?:${[...tlds]
  .sort((a, b) => b.length - a.length)
  .join('|')}))`

const PROTOCOL = '(?:(?:[a-z]+:)?//)?'

const LOCALHOST = 'localhost'

const IPV4 = ipRegex.v4().source

const IPV6 = ipRegex.v6().source

const PORT = '(?::\\d{2,5})?'

const pathPattern = ({ parens }) => {
  const disallowed = parens ? '\\s"' : '\\s"\\)\''
  return `(?:(?:[/?#][^${disallowed}]*[^${disallowed}.?!])|[/])?`
}

const urlPattern = options =>
  `(?:${PROTOCOL}|www\\.)(?:${LOCALHOST}|${IPV4}|${IPV6}|${HOST}${DOMAIN}${TLD})${PORT}${pathPattern(
    options
  )}`

module.exports = {
  IPV4,
  IPV6,
  LABEL_CHAR,
  LOCALHOST,
  PORT,
  pathPattern,
  urlPattern,
  urlRegexForTest: new UrlRegExp(`(?:^${urlPattern({ parens: true })}$)`, 'i')
}
