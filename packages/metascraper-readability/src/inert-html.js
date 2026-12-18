'use strict'

const { load } = require('cheerio')

const NAME_END = '(?![^\\s/>])'
const ATTRIBUTES = '[^">]*(?:"[^"]*"[^">]*)*'

const TOKENS = new RegExp(
  [
    '<!--[\\s\\S]*?(?:-->|$)',
    `<(script|style)${NAME_END}${ATTRIBUTES}>[\\s\\S]*?(?:</\\1>|$)`,
    `(<plaintext${NAME_END}${ATTRIBUTES}>)[\\s\\S]*`,
    `(<(iframe|noembed|noframes|noscript|xmp)${NAME_END}${ATTRIBUTES}>)([\\s\\S]*?)(?=</\\4>|$)`,
    `<[a-z/!]${ATTRIBUTES}(?:>|"[^"]*$)`
  ].join('|'),
  'gi'
)

const balanceTags = html => {
  try {
    return load(html, null, false).html()
  } catch (_) {
    return ''
  }
}

const toInertHtml = (html, isInsideNoscript = false) =>
  html.replace(TOKENS, (token, _, plaintextTag, openTag, tagName, content) => {
    if (plaintextTag) return plaintextTag
    if (!openTag) return token
    if (isInsideNoscript || tagName.toLowerCase() !== 'noscript') return openTag
    return openTag + toInertHtml(balanceTags(content), true)
  })

module.exports = toInertHtml
