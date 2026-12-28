'use strict'

const {
  $jsonld,
  $meta,
  $withinItemprop,
  $withinMeta,
  logo: logoFn,
  toRule
} = require('@metascraper/helpers')
const { eq, get } = require('lodash')

const toLogoUrl = ($, propName) => {
  const logo = $jsonld(propName)($)
  const width = get(logo, 'width')
  const height = get(logo, 'height')
  return width && height && eq(width, height) && get(logo, 'url')
}

const applyFilter = async (filter, url) => {
  const verdict = await filter(url)
  if (verdict === true) return url
  return verdict || undefined
}

module.exports = ({ filter } = {}) => {
  const mapper = filter
    ? async (value, opts) => {
      const url = logoFn(value, opts)
      return typeof url === 'string' ? applyFilter(filter, url) : url
    }
    : logoFn

  const toLogo = toRule(mapper)

  const rules = {
    logo: [
      toLogo($meta('og:logo')),
      toLogo($ => $withinMeta($, 'meta[itemprop="logo"]').attr('content')),
      toLogo($ => $withinItemprop($, 'img[itemprop="logo"]').attr('src')),
      toLogo($ =>
        $withinItemprop($, '[itemprop="logo"]').find('img').attr('src')
      ),
      toLogo($ => toLogoUrl($, 'brand.logo')),
      toLogo($ => toLogoUrl($, 'organization.logo')),
      toLogo($ => toLogoUrl($, 'place.logo')),
      toLogo($ => toLogoUrl($, 'product.logo')),
      toLogo($ => toLogoUrl($, 'service.logo')),
      toLogo($ => toLogoUrl($, 'publisher.logo')),
      toLogo($ => toLogoUrl($, 'logo.url')),
      toLogo($ => toLogoUrl($, 'logo'))
    ]
  }

  rules.pkgName = 'metascraper-logo'

  return rules
}
