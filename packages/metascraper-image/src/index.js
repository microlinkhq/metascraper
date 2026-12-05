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
const { createBudgetPerExtraction } = require('./budget')

const MAX_GUESSED_URL_LENGTH = 2048

const MAX_GUESSED_IMAGE_CALLS = 32

const isDeclaredImage = createImageValidator({ isPlaceholderUrl: isBeaconUrl })

const isGuessedImage = createImageValidator({
  isPlaceholderUrl: isGuessedPlaceholderUrl,
  maxLength: MAX_GUESSED_URL_LENGTH
})

const guessedImageBudgetOf = createBudgetPerExtraction(
  image,
  MAX_GUESSED_IMAGE_CALLS
)

const toImage = toRule((value, { url }) => isDeclaredImage(value, url, image))

const imgSource = createImgSource(isGuessedImage)

const firstIfItHasSrc = elements => elements.first().filter('[src]')

const toImgImage =
  (selector, { isSkipped = () => false, select = elements => elements } = {}) =>
    extraction => {
      const { htmlDom: $, url } = extraction
      const budgetedImage = guessedImageBudgetOf(extraction)
      return $filter($, select($(selector)), el =>
        isSkipped(el) ? undefined : imgSource(el, url, budgetedImage)
      )
    }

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
      toImgImage('img[alt*="author" i]', { select: firstIfItHasSrc }),
      toImgImage('img[src]:not([aria-hidden="true"])', {
        isSkipped: isInvisible
      })
    ]
  }

  rules.pkgName = 'metascraper-image'

  return rules
}
