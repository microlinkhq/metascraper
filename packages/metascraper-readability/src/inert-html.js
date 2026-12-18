'use strict'

const { load } = require('cheerio')

const ATTRIBUTES = '[^">]*(?:"[^"]*"[^">]*)*'

const TOKENS = new RegExp(
  [
    '<!--[\\s\\S]*?-->',
    `<(script|style)(?![\\w-])${ATTRIBUTES}>[\\s\\S]*?</\\1>`,
    `(<(iframe|noembed|noframes|noscript|xmp|plaintext)(?![\\w-])${ATTRIBUTES}(?<!/)>)([\\s\\S]*?)(?=</\\3>)`,
    `<[a-z/!]${ATTRIBUTES}>`
  ].join('|'),
  'gi'
)

const toInertHtml = html =>
  html.replace(TOKENS, (token, _, openTag, tagName, content) => {
    if (!openTag) return token
    if (tagName.toLowerCase() !== 'noscript') return openTag
    return openTag + toInertHtml(load(content, null, false).html())
  })

module.exports = toInertHtml
