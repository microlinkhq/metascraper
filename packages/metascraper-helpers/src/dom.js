'use strict'

const condenseWhitespace = require('condense-whitespace').default

const htmlCache = new WeakMap()

const searchesByDom = new WeakMap()

const $within = ($, scope, selector) => {
  const searches = searchesByDom.get($)
  if (searches === undefined) return $(selector)
  if (!searches.has(scope)) searches.set(scope, $(scope))
  return searches.get(scope).filter(selector)
}

const $withinMeta = ($, selector) => $within($, 'meta', selector)

const $withinItemprop = ($, selector) => $within($, '[itemprop]', selector)

const reuseSearches = async ($, fn) => {
  const searches = new Map()
  searchesByDom.set($, searches)
  try {
    return await fn()
  } finally {
    if (searchesByDom.get($) === searches) searchesByDom.delete($)
  }
}

const textOf = el => condenseWhitespace(el.text())

const $filter = ($, matchedEl, fn = textOf) => {
  let matched

  matchedEl.each(function () {
    const result = fn($(this))

    if (result) {
      matched = result
      return false
    }
  })

  return matched
}

$filter.fn = textOf

const metaSelector = attr =>
  `meta[name="${attr}" i], meta[property="${attr}" i]`

const $meta = attr => $ => $withinMeta($, metaSelector(attr)).attr('content')

const $metaAll = attr => $ =>
  $withinMeta($, metaSelector(attr))
    .map((_, element) => $(element).attr('content'))
    .get()

const getHtml = htmlDom => {
  if (!htmlCache.has(htmlDom)) {
    htmlCache.set(htmlDom, htmlDom.html())
  }
  return htmlCache.get(htmlDom)
}

module.exports = {
  $filter,
  $meta,
  $metaAll,
  $withinItemprop,
  $withinMeta,
  getHtml,
  reuseSearches
}
