'use strict'

const {
  $filter,
  author,
  description,
  isUrlOnDomains,
  memoizeOne,
  toRule
} = require('@metascraper/helpers')

const toDescription = toRule(description)
const toAuthor = toRule(author)

const SOUNDCLOUD_DOMAINS = ['soundcloud.com']

const test = memoizeOne(url => isUrlOnDomains(url, SOUNDCLOUD_DOMAINS))

module.exports = () => {
  const rules = {
    author: [toAuthor($ => $filter($, $('.soundTitle__username')))],
    description: [toDescription($ => $filter($, $('.soundTitle__description')))]
  }

  rules.test = ({ url }) => test(url)

  rules.pkgName = 'metascraper-soundcloud'

  return rules
}

module.exports.test = test
