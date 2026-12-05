'use strict'

const { $jsonld, $meta, image, toRule } = require('@metascraper/helpers')

const { isBeaconUrl, isGuessedPlaceholderUrl } = require('./placeholder')
const { createImageValidator } = require('./validate')
const { createImgSource, isInvisible } = require('./img')
const { createBudgetPerExtraction } = require('./budget')

const MAX_GUESSED_URL_LENGTH = 2048

const MAX_GUESSED_CANDIDATES = 64

const isDeclaredImage = createImageValidator({ isPlaceholderUrl: isBeaconUrl })

const isGuessedImage = createImageValidator({
  isPlaceholderUrl: isGuessedPlaceholderUrl,
  maxLength: MAX_GUESSED_URL_LENGTH
})

const candidateBudgetOf = createBudgetPerExtraction(MAX_GUESSED_CANDIDATES)

const toImage = toRule((value, { url }) => isDeclaredImage(value, url, image))

const imgSource = createImgSource()

const firstIfItHasSrc = elements => elements.first().filter('[src]')

const toImgImage =
  (selector, { isSkipped = () => false, select = elements => elements } = {}) =>
    extraction => {
      const { htmlDom: $, url } = extraction
      const budget = candidateBudgetOf(extraction)
      const toImageUrl = value =>
        typeof value === 'string' && budget.spend()
          ? isGuessedImage(value, url, image)
          : undefined
      for (const node of select($(selector)).toArray()) {
        if (budget.isSpent()) return
        const el = $(node)
        const found = isSkipped(el) ? undefined : imgSource(el, url, toImageUrl)
        if (found) return found
      }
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
