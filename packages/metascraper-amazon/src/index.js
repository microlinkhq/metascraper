'use strict'

const {
  $filter,
  author,
  lang,
  memoizeOne,
  parseUrl,
  title,
  toRule,
  url
} = require('@metascraper/helpers')

const AMAZON_HOSTNAME = /(?:^|\.)(?:amazon|amzn)\.(?:com?\.)?[a-z]+$/

const MAIN_IMAGE = '#landingImage, #imgBlkFront, #imgTagWrapperId img'

const isAmazonUrl = url => {
  const { domain, hostname } = parseUrl(url)
  if (domain === 'a.co') return true
  return Boolean(hostname) && AMAZON_HOSTNAME.test(hostname)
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

const toUrl = toRule(url)
const toAuthor = toRule(author)
const toTitle = toRule(title, { removeSeparator: false })
const toLang = toRule(lang)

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
      toUrl($ => $(MAIN_IMAGE).attr('data-old-hires')),
      toUrl($ => $(MAIN_IMAGE).attr('src')),
      toUrl($ => $('.a-dynamic-image').attr('data-old-hires')),
      toUrl($ => $('.a-dynamic-image').attr('src'))
    ]
  }

  rules.test = ({ url }) => test(url)

  rules.pkgName = 'metascraper-amazon'

  return rules
}

module.exports.test = test
