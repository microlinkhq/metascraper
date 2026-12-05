'use strict'

const {
  MAX_PIXEL_SIZE,
  isDataUri,
  isPlaceholderFilename
} = require('./placeholder')

const LAZY_SOURCE_ATTRIBUTES = ['data-src', 'data-lazy-src', 'data-original']

const LAZY_SRCSET_ATTRIBUTES = ['data-srcset', 'data-lazy-srcset']

const HIDDEN_STYLE =
  /(?:^|;)\s*(?:display\s*:\s*none|visibility\s*:\s*hidden)\s*(?:!important\s*)?(?:;|$)/i

const SRCSET_CANDIDATE = /[\s,]*(\S*[^\s,])(?:,+|[^,]*)/g

const TEMPLATE_OR_WHITESPACE = /[\s{}]/

const IMAGE_EXTENSION = /\.(?:avif|gif|jpe?g|png|svg|webp)(?:[?#]|$)/i

const isHiddenByStyle = style => style !== undefined && HIDDEN_STYLE.test(style)

const isSizeAttributeTiny = value =>
  value !== undefined && Number.parseFloat(value) <= MAX_PIXEL_SIZE

const isTrackingPixel = el =>
  isSizeAttributeTiny(el.attr('width')) &&
  isSizeAttributeTiny(el.attr('height'))

const isInvisible = el =>
  el.attr('hidden') !== undefined || isHiddenByStyle(el.attr('style'))

const isUnseen = el => isInvisible(el) || isTrackingPixel(el)

const firstLinkedSrcsetUrl = srcset => {
  if (srcset === undefined) return
  for (const [, candidate] of srcset.matchAll(SRCSET_CANDIDATE)) {
    if (!isDataUri(candidate)) return candidate
  }
}

const isUrlLike = value =>
  !TEMPLATE_OR_WHITESPACE.test(value) &&
  (value.includes('/') || IMAGE_EXTENSION.test(value))

const isLazyUrl = value =>
  value !== undefined && !isDataUri(value) && isUrlLike(value.trim())

const isPlaceholderSource = src =>
  !src || isDataUri(src) || isPlaceholderFilename(src)

const findLazySource = (el, toImageUrl) => {
  for (const attribute of LAZY_SOURCE_ATTRIBUTES) {
    const value = el.attr(attribute)
    const image = isLazyUrl(value) ? toImageUrl(value) : undefined
    if (image) return image
  }
  for (const attribute of LAZY_SRCSET_ATTRIBUTES) {
    const value = firstLinkedSrcsetUrl(el.attr(attribute))
    const image = isLazyUrl(value) ? toImageUrl(value) : undefined
    if (image) return image
  }
}

const findSource = (el, toImageUrl) => {
  const src = el.attr('src')
  const srcset = () => toImageUrl(firstLinkedSrcsetUrl(el.attr('srcset')))
  if (isPlaceholderSource(src)) {
    return findLazySource(el, toImageUrl) ?? srcset() ?? toImageUrl(src)
  }
  return toImageUrl(src) ?? findLazySource(el, toImageUrl) ?? srcset()
}

const createImgSource = toImageUrl => (el, url) =>
  isUnseen(el) ? undefined : findSource(el, value => toImageUrl(value, url))

module.exports = { createImgSource }
