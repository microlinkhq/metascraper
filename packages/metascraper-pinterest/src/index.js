'use strict'

/**
 * Prefer the Pinterest user avatar when og:image is the generic share card.
 */

const {
  $jsonld,
  $meta,
  image,
  isUrlOnDomains,
  memoizeOne,
  toRule
} = require('@metascraper/helpers')

const toImage = toRule(image)

const PINTEREST_DOMAINS = [
  'pin.it',
  'pinterest.at',
  'pinterest.be',
  'pinterest.ca',
  'pinterest.ch',
  'pinterest.cl',
  'pinterest.co',
  'pinterest.co.in',
  'pinterest.co.kr',
  'pinterest.co.nz',
  'pinterest.co.uk',
  'pinterest.com',
  'pinterest.com.au',
  'pinterest.com.ec',
  'pinterest.com.mx',
  'pinterest.com.pe',
  'pinterest.de',
  'pinterest.dk',
  'pinterest.es',
  'pinterest.fr',
  'pinterest.hu',
  'pinterest.id',
  'pinterest.ie',
  'pinterest.in',
  'pinterest.it',
  'pinterest.jp',
  'pinterest.kr',
  'pinterest.mx',
  'pinterest.nl',
  'pinterest.nz',
  'pinterest.pe',
  'pinterest.ph',
  'pinterest.pt',
  'pinterest.ru',
  'pinterest.se',
  'pinterest.th',
  'pinterest.tw',
  'pinterest.uk',
  'pinterest.vn'
]

const test = memoizeOne(url => isUrlOnDomains(url, PINTEREST_DOMAINS))

const DEFAULT_OG = 'default_open_graph'

module.exports = () => {
  const rules = {
    image: [
      toImage($ => {
        const og = $meta('og:image')($)
        if (!og?.includes(DEFAULT_OG)) return
        return $jsonld('mainEntity.image.contentUrl')($)
      })
    ]
  }

  rules.test = ({ url }) => test(url)

  rules.pkgName = 'metascraper-pinterest'

  return rules
}

module.exports.test = test
