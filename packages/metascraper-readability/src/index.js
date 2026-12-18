'use strict'

const { composeRule, getHtml } = require('@metascraper/helpers')
const { Readability } = require('@mozilla/readability')
const asyncMemoizeOne = require('async-memoize-one')
const { parseHTML } = require('linkedom')
const { load } = require('cheerio')

const toInertHtml = require('./inert-html')

const parseReader = reader => {
  let parsed = {}
  try {
    parsed = reader.parse()
  } catch (_) {}
  return parsed
}

const getBaseUrl = (document, documentUrl) => {
  const href = document.querySelector('base[href]')?.getAttribute('href')
  if (!href) return documentUrl
  try {
    return new URL(href, documentUrl).href
  } catch (_) {
    return documentUrl
  }
}

const getDocument = ({ url, html }) => {
  const documentUrl = new URL(url).href
  const { document } = parseHTML(toInertHtml(html))
  for (const template of document.querySelectorAll('template')) {
    template.textContent = ''
  }
  Object.defineProperties(document, {
    documentURI: { value: documentUrl },
    baseURI: { value: getBaseUrl(document, documentUrl) }
  })
  return document
}

const isSameReading = (
  [url, html, readabilityOpts],
  [oldUrl, oldHtml, oldReadabilityOpts]
) =>
  url === oldUrl && html === oldHtml && readabilityOpts === oldReadabilityOpts

const readDocumentHtml = asyncMemoizeOne(
  async (url, html, readabilityOpts) =>
    parseReader(new Readability(getDocument({ url, html }), readabilityOpts)),
  isSameReading
)

const readability = asyncMemoizeOne(
  async (url, html, readabilityOpts) =>
    readDocumentHtml(url, load(html).html(), readabilityOpts),
  isSameReading
)

const RAW_TEXT_ELEMENTS = new Set([
  'script',
  'style',
  'xmp',
  'iframe',
  'noembed',
  'noframes',
  'noscript'
])

const toHtmlSafeNodes = ($, nodes, isRawText) => {
  for (const node of [...nodes]) {
    const name = node.name?.toLowerCase()
    if (name === 'plaintext') $(node).remove()
    else if (node.children) {
      const isInRawText = isRawText || RAW_TEXT_ELEMENTS.has(name)
      toHtmlSafeNodes($, node.children, isInRawText)
    } else if (isRawText && node.type === 'text') {
      node.data = node.data.replaceAll('<', '\\u003c')
    }
  }
}

const serializeXmlAsHtml = $ => {
  const copy = load(getHtml($), { xml: true })
  toHtmlSafeNodes(copy, copy.root().contents(), false)
  return copy.html({ xml: { xmlMode: false } })
}

const getDocumentHtml = $ =>
  $._options?.xmlMode ? serializeXmlAsHtml($) : getHtml($)

const isWholeDocument = $ =>
  $.root().children('html').children('head + body').length > 0

module.exports = ({ readabilityOpts } = {}) => {
  const readingsByHtmlDom = new WeakMap()

  const getReadability = composeRule(($, url) => {
    if (!readingsByHtmlDom.has($)) readingsByHtmlDom.set($, new Map())
    const readingByUrl = readingsByHtmlDom.get($)
    if (!readingByUrl.has(url)) {
      const read = isWholeDocument($) ? readDocumentHtml : readability
      readingByUrl.set(url, read(url, getDocumentHtml($), readabilityOpts))
    }
    return readingByUrl.get(url)
  })

  const rules = {
    author: getReadability({ from: 'byline', to: 'author' }),
    description: getReadability({ from: 'excerpt', to: 'description' }),
    lang: getReadability({ from: 'lang' }),
    publisher: getReadability({ from: 'siteName', to: 'publisher' }),
    title: getReadability({ from: 'title' })
  }

  rules.pkgName = 'metascraper-readability'

  return rules
}

module.exports.readability = readability
