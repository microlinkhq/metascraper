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
      toTitle($jsonld('headline')),
      toTitle($jsonld('name')),
      toTitle($ => $filter($, $('title')))
    ],
    description: [toDescription($jsonld('description'))]
  }

  rules.test = ({ url }) => test(url)

  rules.pkgName = 'metascraper-uol'

  return rules
}

module.exports.test = test
