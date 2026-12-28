'use strict'

const {
  $jsonld,
  $meta,
  $withinMeta,
  image,
  toRule
} = require('@metascraper/helpers')

const { isBeaconUrl, isGuessedPlaceholderUrl } = require('./placeholder')
const { createImageValidator } = require('./validate')
const { findImgSource } = require('./img')
const { isInvisible } = require('./visibility')
const { createBudget, perExtraction } = require('./budget')

const MAX_GUESSED_URL_LENGTH = 8192

const MAX_GUESSED_CANDIDATES = 64

const LAST_RESORT_CANDIDATES = 8

const isDeclaredImage = createImageValidator({ isPlaceholderUrl: isBeaconUrl })

const isGuessedImage = createImageValidator({
  isPlaceholderUrl: isGuessedPlaceholderUrl,
  maxLength: MAX_GUESSED_URL_LENGTH
})

const extractionStateOf = perExtraction(() => ({
  budget: createBudget(MAX_GUESSED_CANDIDATES),
  rejected: new WeakSet(),
  checkedCounts: new WeakMap()
}))

const createScan = ({ alreadyChecked, budget, check }) => {
  let calls = 0
  let checked = alreadyChecked
  let isCutShort = false
  return {
    toImageUrl: value => {
      calls++
      if (calls <= alreadyChecked) return
      if (!budget.spend()) {
        isCutShort = true
        return
      }
      checked = calls
      return check(value)
    },
    isCutShort: () => isCutShort,
    checkedCount: () => checked
  }
}

const toImage = toRule((value, { url }) => isDeclaredImage(value, url, image))

const firstIfItHasSrc = elements => elements.first().filter('[src]')

const toImgImage =
  (
    selector,
    {
      isSkipped = () => false,
      select = elements => elements,
      minimumCandidates = 0
    } = {}
  ) =>
    extraction => {
      const { htmlDom: $, url } = extraction
      const { budget, rejected, checkedCounts } = extractionStateOf(extraction)
      budget.topUp(minimumCandidates)
      for (const node of select($(selector)).toArray()) {
        if (budget.isSpent()) return
        const el = $(node)
        if (rejected.has(node) || isSkipped(el)) continue
        const scan = createScan({
          alreadyChecked: checkedCounts.get(node) ?? 0,
          budget,
          check: value => isGuessedImage(value, url, image)
        })
        const found = findImgSource(el, scan.toImageUrl)
        if (found) return found
        if (scan.isCutShort()) checkedCounts.set(node, scan.checkedCount())
        else rejected.add(node)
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
      toImage($ => $withinMeta($, 'meta[itemprop="image"]').attr('content')),
      toImage($jsonld('image.0.url')),
      toImage($jsonld('image.url')),
      toImage($jsonld('image')),
      toImgImage('article img[src]'),
      toImgImage('#content img[src]'),
      toImgImage('img[alt*="author" i]', { select: firstIfItHasSrc }),
      toImgImage('img[src]:not([aria-hidden="true"])', {
        isSkipped: isInvisible,
        minimumCandidates: LAST_RESORT_CANDIDATES
      })
    ]
  }

  rules.pkgName = 'metascraper-image'

  return rules
}
