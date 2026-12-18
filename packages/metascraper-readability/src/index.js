'use strict'

const { composeRule, getHtml } = require('@metascraper/helpers')
const { Readability } = require('@mozilla/readability')
const asyncMemoizeOne = require('async-memoize-one')
const { parseHTML } = require('linkedom')

const parseReader = reader => {
  let parsed = {}
  try {
    parsed = reader.parse()
  } catch (_) {}
  return parsed
}

const isSameReading = (
  [url, html, readabilityOpts],
  [oldUrl, oldHtml, oldReadabilityOpts]
) =>
  url === oldUrl && html === oldHtml && readabilityOpts === oldReadabilityOpts

const readability = asyncMemoizeOne(async (url, html, readabilityOpts) => {
  const { document } = parseHTML(html, { location: new URL(url) })
  return parseReader(new Readability(document, readabilityOpts))
}, isSameReading)

module.exports = ({ readabilityOpts } = {}) => {
  const readingsByHtmlDom = new WeakMap()

  const getReadability = composeRule(($, url) => {
    if (!readingsByHtmlDom.has($)) readingsByHtmlDom.set($, new Map())
    const readingByUrl = readingsByHtmlDom.get($)
    if (!readingByUrl.has(url)) {
      readingByUrl.set(url, readability(url, getHtml($), readabilityOpts))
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
