'use strict'

const {
  $filter,
  $jsonld,
  description,
  isUrlOnDomains,
  memoizeOne,
  title,
  toRule
} = require('@metascraper/helpers')

const UOL_DOMAINS = ['uol.com.br', 'torcedores.com']

const test = memoizeOne(url => isUrlOnDomains(url, UOL_DOMAINS))

const toTitle = toRule(title)
const toDescription = toRule(description)

module.exports = () => {
  const rules = {
    title: [
      toTitle(($, url) => $jsonld('headline')($, url)),
      toTitle(($, url) => $jsonld('name')($, url)),
      toTitle($ => $filter($, $('title')))
    ],
    description: [toDescription(($, url) => $jsonld('description')($, url))]
  }

  rules.test = ({ url }) => test(url)

  rules.pkgName = 'metascraper-uol'

  return rules
}

module.exports.test = test
