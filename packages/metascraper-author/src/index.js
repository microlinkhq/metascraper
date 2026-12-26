'use strict'

const {
  $jsonld,
  $filter,
  $meta,
  toRule,
  date,
  author
} = require('@metascraper/helpers')

const REGEX_STRICT = /^\S+\s+\S+/

// `date` needs more than a time, but a byline with a time isn't an author.
const REGEX_TIME =
  /\d[:.]\d{2}\b|\d\s?[ap]\.?m\b|\bat\s\d{1,2}\b|\b(?:12|at)\s(?:noon|midnight)\b/i

const toAuthor = toRule(author)

/**
 * Enforce stricter matching for a `rule`.
 *
 * @param {Function} rule
 * @return {Function} stricter
 */

const strict = rule => async $ => {
  const value = await rule($)
  return REGEX_STRICT.test(value) ? value : undefined
}

module.exports = () => {
  const rules = {
    author: [
      toAuthor($jsonld('author.name')),
      toAuthor($jsonld('brand.name')),
      toAuthor($meta('author')),
      toAuthor($meta('article:author')),
      toAuthor($ => $filter($, $('[itemprop*="author" i] [itemprop="name"]'))),
      toAuthor($ => $filter($, $('[itemprop*="author" i]'))),
      toAuthor($ => $filter($, $('[rel="author"]'))),
      strict(toAuthor($ => $filter($, $('a[class*="author" i]')))),
      strict(toAuthor($ => $filter($, $('[class*="author" i] a')))),
      strict(toAuthor($ => $filter($, $('a[href*="/author/" i]')))),
      toAuthor($ => $filter($, $('a[class*="screenname" i]'))),
      strict(toAuthor($ => $filter($, $('[class*="author" i]')))),
      strict(
        toAuthor($ =>
          $filter($, $('[class*="byline" i]'), el => {
            const value = $filter.fn(el)
            return !REGEX_TIME.test(value) && !date(value) && value
          })
        )
      ),
      toAuthor($meta('twitter:creator'))
    ]
  }

  rules.pkgName = 'metascraper-author'

  return rules
}
