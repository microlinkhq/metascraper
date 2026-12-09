'use strict'

const condenseWhitespace = require('condense-whitespace').default

const htmlCache = new WeakMap()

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

const $meta = attr => $ => $(metaSelector(attr)).attr('content')

const $metaAll = attr => $ =>
  $(metaSelector(attr))
    .map((_, element) => $(element).attr('content'))
    .get()

const getHtml = htmlDom => {
  if (!htmlCache.has(htmlDom)) {
    htmlCache.set(htmlDom, htmlDom.html())
  }
  return htmlCache.get(htmlDom)
}

module.exports = { $filter, $meta, $metaAll, getHtml }
