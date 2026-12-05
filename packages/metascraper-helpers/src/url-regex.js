'use strict'

const ipRegex = require('ip-regex')
const tlds = require('tlds')

const loadRegExp = () => {
  if (process.env.METASCRAPER_RE2 !== 'true') return RegExp
  try {
    return require('re2')
  } catch (_) {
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

const PORT = '(?::\\d{2,5})?'

const pathPattern = ({ parens }) => {
  const disallowed = parens ? '\\s"\'' : '\\s"\\)\''
  return `(?:(?:[/?#][^${disallowed}]*[^${disallowed}.?!])|[/])?`
}

const urlPattern = options =>
  `(?:${PROTOCOL}|www\\.)(?:localhost|${ipRegex.v4().source}|${
    ipRegex.v6().source
  }|${HOST}${DOMAIN}${TLD})${PORT}${pathPattern(options)}`

module.exports = {
  urlRegexForTest: new UrlRegExp(`(?:^${urlPattern({ parens: true })}$)`, 'i'),
  urlRegexForMatch: new UrlRegExp(urlPattern({ parens: false }), 'ig')
}
