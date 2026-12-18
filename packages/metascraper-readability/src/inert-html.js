'use strict'

const { load } = require('cheerio')

const NAME_END = '(?![^\\s/>])'
const ATTRIBUTES = '[^">]*(?:"[^"]*"[^">]*)*'

const SELF_CLOSED_RAW_ELEMENTS = new RegExp(
  `<(iframe|noembed|noframes|noscript|xmp|script|style|textarea|title|template)${NAME_END}(${ATTRIBUTES})(?<=/)>`,
  'gi'
)

const TOKENS = new RegExp(
  [
    '<!--[\\s\\S]*?-->',
    `<(script|style)${NAME_END}${ATTRIBUTES}>[\\s\\S]*?(?:</\\1>|$)`,
    `(<plaintext${NAME_END}${ATTRIBUTES}>)[\\s\\S]*`,
    `(<(iframe|noembed|noframes|noscript|xmp)${NAME_END}${ATTRIBUTES}>)([\\s\\S]*?)(?=</\\4>|$)`,
    `<[a-z/!]${ATTRIBUTES}(?:>|"[^"]*$)`
  ].join('|'),
  'gi'
)

const closeSelfClosed = html =>
  html.replace(
    SELF_CLOSED_RAW_ELEMENTS,
    (_, tagName, attributes) =>
      `<${tagName}${attributes.slice(0, -1)}></${tagName}>`
  )

const balanceTags = html => {
  try {
    return load(html, null, false).html()
  } catch (_) {
    return ''
  }
}

const replaceRawText = (html, isInsideNoscript) =>
  html.replace(TOKENS, (token, _, plaintextTag, openTag, tagName, content) => {
    if (plaintextTag) return plaintextTag
    if (!openTag) return token
    if (isInsideNoscript || tagName.toLowerCase() !== 'noscript') {
      return openTag
    }
    return openTag + replaceRawText(balanceTags(content), true)
  })

const toInertHtml = html => replaceRawText(closeSelfClosed(html), false)

module.exports = { closeSelfClosed, toInertHtml }
