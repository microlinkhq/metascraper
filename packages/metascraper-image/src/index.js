'use strict'

const {
  $jsonld,
  $filter,
  $meta,
  image,
  toRule
} = require('@metascraper/helpers')

const { isBeaconUrl, isGuessedPlaceholderUrl } = require('./placeholder')
const { createImageValidator } = require('./validate')
const { createImgSource, isInvisible } = require('./img')

const MAX_GUESSED_URL_LENGTH = 2048

const declaredImage = createImageValidator({
  image,
  isPlaceholderUrl: isBeaconUrl
})

const guessedImage = createImageValidator({
  image,
  isPlaceholderUrl: isGuessedPlaceholderUrl,
  maxLength: MAX_GUESSED_URL_LENGTH
})

const toImage = toRule(declaredImage)

const imgSource = createImgSource((value, url) => guessedImage(value, { url }))

const toImgImage =
  (selector, isSkipped = () => false) =>
    ({ htmlDom: $, url }) =>
      $filter($, $(selector), el =>
        isSkipped(el) ? undefined : imgSource(el, url)
      )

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
      toImgImage('article img[src]'),
      toImgImage('#content img[src]'),
      toImgImage('img[alt*="author" i]'),
      toImgImage('img[src]:not([aria-hidden="true"])', isInvisible)
    ]
  }

  rules.pkgName = 'metascraper-image'

  return rules
}
