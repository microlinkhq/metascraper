'use strict'

const {
  $jsonld,
  $filter,
  $meta,
  image,
  toRule
} = require('@metascraper/helpers')

const { isPixelOrBeacon, isPlaceholderImage } = require('./placeholder')
const { createImgSource } = require('./img')

const withoutPlaceholders = isPlaceholder => (value, opts) => {
  const result = image(value, opts)
  return result === undefined || isPlaceholder(result) ? undefined : result
}

const declaredImage = withoutPlaceholders(isPixelOrBeacon)

const guessedImage = withoutPlaceholders(isPlaceholderImage)

const toImage = toRule(declaredImage)

const imgSource = createImgSource((value, url) => guessedImage(value, { url }))

const toImgImage =
  selector =>
    ({ htmlDom: $, url }) =>
      $filter($, $(selector), el => imgSource(el, url))

module.exports = () => {
  const rules = {
    image: [
      toImage($meta('og:image:secure_url')),
      toImage($meta('og:image:url')),
      toImage($meta('og:image')),
      toImage($meta('twitter:image:src')),
      toImage($meta('twitter:image')),
      toImage($ => $('meta[itemprop="image"]').attr('content')),
      toImage($jsonld('image.0.url')),
      toImage($jsonld('image.url')),
      toImage($jsonld('image')),
      toImgImage('article img'),
      toImgImage('#content img'),
      toImgImage('img[alt*="author" i]'),
      toImgImage('img:not([aria-hidden="true"])')
    ]
  }

  rules.pkgName = 'metascraper-image'

  return rules
}
