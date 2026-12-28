'use strict'

const {
  $filter,
  $jsonld,
  $meta,
  $withinMeta,
  publisher,
  toRule
} = require('@metascraper/helpers')

const REGEX_TITLE = /^.*?[-|]\s+(.*)$/

const toPublisher = toRule(publisher)

const getFromTitle = text => {
  const matches = REGEX_TITLE.exec(text)
  if (!matches) return false
  let result = matches[1]
  while (REGEX_TITLE.test(result)) result = REGEX_TITLE.exec(result)[1]
  return result
}

module.exports = () => {
  const rules = {
    publisher: [
      toPublisher($jsonld('publisher.name')),
      toPublisher($meta('og:site_name')),
      toPublisher($ =>
        $withinMeta($, 'meta[name*="application-name" i]').attr('content')
      ),
      toPublisher($ =>
        $withinMeta($, 'meta[name*="app-title" i]').attr('content')
      ),
      toPublisher($ =>
        $withinMeta($, 'meta[property*="app_name" i]').attr('content')
      ),
      toPublisher($meta('publisher')),
      toPublisher($meta('twitter:app:name:iphone')),
      toPublisher($meta('twitter:app:name:ipad')),
      toPublisher($meta('twitter:app:name:googleplay')),
      toPublisher($ => $filter($, $('#logo'))),
      toPublisher($ => $filter($, $('.logo'))),
      toPublisher($ => $filter($, $('a[class*="brand" i]'))),
      toPublisher($ => $('[class*="logo" i] a img[alt]').attr('alt')),
      toPublisher($ => $('[class*="logo" i] img[alt]').attr('alt')),
      toPublisher($ =>
        $filter($, $('title'), el => getFromTitle($filter.fn(el)))
      )
    ]
  }

  rules.pkgName = 'metascraper-publisher'

  return rules
}
