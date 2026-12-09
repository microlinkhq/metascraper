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

const $meta = attr => $ =>
  $(`meta[name="${attr}" i], meta[property="${attr}" i]`).attr('content')

const getHtml = htmlDom => {
  if (!htmlCache.has(htmlDom)) {
    htmlCache.set(htmlDom, htmlDom.html())
  }
  return htmlCache.get(htmlDom)
}

module.exports = { $filter, $meta, getHtml }
