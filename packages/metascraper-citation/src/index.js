'use strict'

const {
  $withinMeta,
  author,
  date,
  memoizeOne,
  publisher,
  title,
  toRule
} = require('@metascraper/helpers')

const toAuthor = toRule(author)
const toDate = toRule(date)
const toPublisher = toRule(publisher)
const toTitle = toRule(title)

const meta = name => $ =>
  $withinMeta($, `meta[name="${name}" i]`).attr('content')

const MARKUP =
  'meta[name^="citation_" i], meta[name^="dc." i], meta[name^="dcterms." i]'

const test = memoizeOne($ => $withinMeta($, MARKUP).length > 0)

module.exports = () => {
  const rules = {
    title: [
      toTitle(meta('citation_title')),
      toTitle(meta('dc.title')),
      toTitle(meta('dcterms.title'))
    ],
    author: [
      toAuthor(meta('citation_author')),
      toAuthor(meta('dc.creator')),
      toAuthor(meta('dcterms.creator')),
      toAuthor(meta('dc.contributor')),
      toAuthor(meta('dcterms.contributor'))
    ],
    date: [
      toDate(meta('citation_publication_date')),
      toDate(meta('citation_date')),
      toDate(meta('citation_online_date')),
      toDate(meta('dcterms.issued')),
      toDate(meta('dcterms.created')),
      toDate(meta('dc.date')),
      toDate(meta('dcterms.date'))
    ],
    publisher: [
      toPublisher(meta('citation_publisher')),
      toPublisher(meta('citation_journal_title')),
      toPublisher(meta('dc.publisher')),
      toPublisher(meta('dcterms.publisher'))
    ]
  }

  rules.test = ({ htmlDom }) => test(htmlDom)
  rules.pkgName = 'metascraper-citation'

  return rules
}

module.exports.test = test
