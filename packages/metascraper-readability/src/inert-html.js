'use strict'

const { load } = require('cheerio')

const NAME_END = '(?![^\\s/>])'
const ATTRIBUTES = '[^">]*(?:"[^"]*"[^">]*)*'

const QUOTED_ATTRIBUTES = '[^"\'>]*(?:(?:"[^"]*"|\'[^\']*\')[^"\'>]*)*'

const TOKENS = new RegExp(
  [
    '<!--[\\s\\S]*?-->',
    `<(iframe|noembed|noframes|noscript|xmp|script|style|textarea|title|template)(\\s${QUOTED_ATTRIBUTES}(?<=[\\s"']))?/>`,
    `<(script|style|textarea|title)${NAME_END}${ATTRIBUTES}>[\\s\\S]*?(?:</\\3>|$)`,
    `(<plaintext${NAME_END}${ATTRIBUTES}>)[\\s\\S]*`,
    `(<(iframe|noembed|noframes|noscript|xmp)${NAME_END}${ATTRIBUTES}>)([\\s\\S]*?)(?=</\\6>|$)`,
    `<[a-z/!]${ATTRIBUTES}(?:>|"[^"]*$)`
  ].join('|'),
  'gi'
)

const closeTag = (tagName, attributes = '') =>
  `<${tagName}${attributes}></${tagName}>`

const closeSelfClosed = html =>
  html.replace(TOKENS, (token, tagName, attributes) =>
    tagName ? closeTag(tagName, attributes) : token
  )

const balanceTags = html => {
  try {
    return load(html, null, false).html()
  } catch (_) {
    return ''
  }
}

const replaceRawText = (html, isInsideNoscript) =>
  html.replace(
    TOKENS,
    (
      token,
      selfClosedName,
      attributes,
      _,
      plaintextTag,
      openTag,
      tagName,
      content
    ) => {
      if (selfClosedName) return closeTag(selfClosedName, attributes)
      if (plaintextTag) return plaintextTag
      if (!openTag) return token
      if (isInsideNoscript || tagName.toLowerCase() !== 'noscript') {
        return openTag
      }
      return openTag + replaceRawText(balanceTags(content), true)
    }
  )

const toInertHtml = html => replaceRawText(html, false)

module.exports = { closeSelfClosed, toInertHtml }
