'use strict'

const { isUrl, reuseSearches } = require('@metascraper/helpers')
const { load } = require('cheerio')
const whoops = require('whoops')

const { loadRules, mergeRules } = require('./rules')
const getData = require('./get-data')

const MetascraperError = whoops('MetascraperError')

module.exports = rules => {
  const loadedRules = loadRules(rules)
  return async ({
    url,
    html = '',
    htmlDom,
    rules: inlineRules,
    validateUrl = true,
    omitPropNames,
    pickPropNames,
    ...props
  } = {}) => {
    if (validateUrl && !isUrl(url)) {
      throw new MetascraperError({
        message: 'Need to provide a valid URL.',
        code: 'INVALID_URL'
      })
    }

    const dom = htmlDom ?? load(html, { baseURI: url })

    return reuseSearches(dom, () =>
      getData({
        url,
        htmlDom: dom,
        rules: mergeRules(
          inlineRules,
          loadedRules,
          omitPropNames,
          pickPropNames
        ),
        ...props
      })
    )
  }
}
