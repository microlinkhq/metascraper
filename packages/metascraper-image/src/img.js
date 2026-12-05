'use strict'

const { MAX_PIXEL_SIZE, isPlaceholderFilename } = require('./placeholder')

const LAZY_SOURCE_ATTRIBUTES = ['data-src', 'data-lazy-src', 'data-original']

const LAZY_SRCSET_ATTRIBUTES = ['data-srcset', 'data-lazy-srcset']

const HIDDEN_STYLE =
  /(?:^|;)\s*(?:display\s*:\s*none|visibility\s*:\s*hidden)\s*(?:!important\s*)?(?:;|$)/i

const SRCSET_FIRST_URL = /^\s*(\S*[^\s,])/

const isHiddenByStyle = style => style !== undefined && HIDDEN_STYLE.test(style)

const isSizeAttributeTiny = value =>
  value !== undefined && Number.parseFloat(value) <= MAX_PIXEL_SIZE

const isTrackingPixel = el =>
  isSizeAttributeTiny(el.attr('width')) &&
  isSizeAttributeTiny(el.attr('height'))

const isInvisible = el =>
  el.attr('hidden') !== undefined ||
  el.attr('aria-hidden') === 'true' ||
  isHiddenByStyle(el.attr('style'))

const isUnseen = el => isInvisible(el) || isTrackingPixel(el)

const firstSrcsetUrl = srcset =>
  srcset === undefined ? undefined : SRCSET_FIRST_URL.exec(srcset)?.[1]

const isDataUri = value => value.trimStart().startsWith('data:')

const isLinkedSource = value => value !== undefined && !isDataUri(value)

const isPlaceholderSource = src =>
  !src || isDataUri(src) || isPlaceholderFilename(src)

const findLazySource = (el, toImageUrl) => {
  for (const attribute of LAZY_SOURCE_ATTRIBUTES) {
    const value = el.attr(attribute)
    const image = isLinkedSource(value) ? toImageUrl(value) : undefined
    if (image) return image
  }
  for (const attribute of LAZY_SRCSET_ATTRIBUTES) {
    const value = firstSrcsetUrl(el.attr(attribute))
    const image = isLinkedSource(value) ? toImageUrl(value) : undefined
    if (image) return image
  }
}

const findSource = (el, toImageUrl) => {
  const src = el.attr('src')
  const srcset = () => toImageUrl(firstSrcsetUrl(el.attr('srcset')))
  if (isPlaceholderSource(src)) {
    return findLazySource(el, toImageUrl) ?? toImageUrl(src) ?? srcset()
  }
  return toImageUrl(src) ?? findLazySource(el, toImageUrl) ?? srcset()
}

const createImgSource = toImageUrl => (el, url) =>
  isUnseen(el) ? undefined : findSource(el, value => toImageUrl(value, url))

module.exports = { createImgSource }
