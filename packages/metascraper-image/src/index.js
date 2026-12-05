'use strict'

const {
  $jsonld,
  $filter,
  $meta,
  image,
  toRule
} = require('@metascraper/helpers')

const {
  isDataUri,
  isDeclaredPlaceholder,
  isGuessedPlaceholder
} = require('./placeholder')
const { isMediaPath } = require('./url-path')
const { createImgSource, isInvisible } = require('./img')

const MAX_GUESSED_URL_LENGTH = 2048

const isRejectedUrl = (value, maxLength) =>
  !isDataUri(value) && (value.length > maxLength || isMediaPath(value))

const withoutPlaceholders =
  (isPlaceholder, maxLength = Infinity) =>
    (value, opts) => {
      if (
        typeof value === 'string' &&
      (isPlaceholder(value) || isRejectedUrl(value, maxLength))
      ) {
        return undefined
      }
      const result = image(value, opts)
      return result === undefined || isPlaceholder(result) ? undefined : result
    }

const declaredImage = withoutPlaceholders(isDeclaredPlaceholder)

const guessedImage = withoutPlaceholders(
  isGuessedPlaceholder,
  MAX_GUESSED_URL_LENGTH
)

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
      toImgImage('article img'),
      toImgImage('#content img'),
      toImgImage('img[alt*="author" i]'),
      toImgImage('img:not([aria-hidden="true"])', isInvisible)
    ]
  }

  rules.pkgName = 'metascraper-image'

  return rules
}
