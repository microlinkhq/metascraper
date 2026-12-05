'use strict'

const {
  $filter,
  author,
  isUrl,
  lang,
  memoizeOne,
  parseUrl,
  title,
  toRule,
  url
} = require('@metascraper/helpers')

const AMAZON_SUFFIXES = [
  'ae',
  'ca',
  'cn',
  'co.jp',
  'co.uk',
  'co.za',
  'com',
  'com.au',
  'com.be',
  'com.br',
  'com.mx',
  'com.tr',
  'de',
  'eg',
  'es',
  'fr',
  'ie',
  'in',
  'it',
  'nl',
  'pl',
  'sa',
  'se',
  'sg'
]

const AMZN_SUFFIXES = ['asia', 'com', 'eu', 'in', 'to']

const AMAZON_DOMAINS = new Set([
  'a.co',
  ...AMAZON_SUFFIXES.map(suffix => `amazon.${suffix}`),
  ...AMZN_SUFFIXES.map(suffix => `amzn.${suffix}`)
])

const MAIN_IMAGE_SELECTORS = [
  '#landingImage',
  '#imgBlkFront',
  '#imgTagWrapperId img'
]

const MAIN_IMAGE_ATTRIBUTES = ['data-old-hires', 'src']

const lastLabels = (labels, count) => labels.slice(-count).join('.')

const isAmazonUrl = url => {
  const { hostname } = parseUrl(url)
  if (!hostname) return false
  const labels = hostname.split('.')
  return (
    AMAZON_DOMAINS.has(lastLabels(labels, 2)) ||
    AMAZON_DOMAINS.has(lastLabels(labels, 3))
  )
}

const test = memoizeOne(isAmazonUrl)

const SUFFIX_LANGUAGES = {
  ca: 'en',
  cn: 'zh',
  'co.jp': 'ja',
  'co.uk': 'en',
  'com.mx': 'es',
  com: 'en',
  de: 'de',
  es: 'es',
  fr: 'fr',
  in: 'en',
  it: 'it'
}

const getDomainLanguage = url => SUFFIX_LANGUAGES[parseUrl(url).publicSuffix]

const toAuthor = toRule(author)
const toTitle = toRule(title, { removeSeparator: false })
const toLang = toRule(lang)

const linkedUrl = (value, opts) => {
  const absolute = url(value, opts)
  return isUrl(absolute) ? absolute : undefined
}

const toLinkedUrl = toRule(linkedUrl)

const mainImageRules = () =>
  MAIN_IMAGE_ATTRIBUTES.flatMap(name =>
    MAIN_IMAGE_SELECTORS.map(selector =>
      toLinkedUrl($ => $(selector).attr(name))
    )
  )

module.exports = () => {
  const rules = {
    lang: [toLang(($, url) => getDomainLanguage(url))],
    author: [
      toAuthor($ => $filter($, $('.contributorNameID'))),
      toAuthor($ => $filter($, $('#bylineInfo'))),
      toAuthor($ => $filter($, $('#brand')))
    ],
    title: [
      toTitle($ => $filter($, $('#productTitle'))),
      toTitle($ => $filter($, $('#btAsinTitle'))),
      toTitle($ => $filter($, $('h1.a-size-large'))),
      toTitle($ => $filter($, $('#item_name')))
    ],
    publisher: () => 'Amazon',
    image: [
      ...mainImageRules(),
      toLinkedUrl($ => $('.a-dynamic-image').attr('data-old-hires')),
      toLinkedUrl($ => $('.a-dynamic-image').attr('src'))
    ]
  }

  rules.test = ({ url }) => test(url)

  rules.pkgName = 'metascraper-amazon'

  return rules
}

module.exports.test = test
