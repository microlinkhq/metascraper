'use strict'

const { MAX_PIXEL_SIZE } = require('./placeholder')

const LAZY_SOURCE_ATTRIBUTES = ['data-src', 'data-lazy-src', 'data-original']

const MIN_VISIBLE_OPACITY = 0.1

const HIDDEN_STYLE =
  /(?:^|;)\s*(?:display\s*:\s*none|visibility\s*:\s*hidden)\s*(?:!important\s*)?(?:;|$)/i

const OPACITY_STYLE = /(?:^|;)\s*opacity\s*:\s*([\d.]+)(%?)/i

const SRCSET_FIRST_URL = /^\s*(\S*[^\s,])/

const PERCENT = 100

const opacityOf = style => {
  const match = OPACITY_STYLE.exec(style)
  if (!match) return 1
  const opacity = Number.parseFloat(match[1])
  return match[2] ? opacity / PERCENT : opacity
}

const isHiddenByStyle = style =>
  style !== undefined &&
  (HIDDEN_STYLE.test(style) || opacityOf(style) < MIN_VISIBLE_OPACITY)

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

const isRemoteSource = value =>
  value !== undefined && !value.trimStart().startsWith('data:')

const findSource = (el, toImageUrl) => {
  for (const attribute of LAZY_SOURCE_ATTRIBUTES) {
    const value = el.attr(attribute)
    const image = isRemoteSource(value) ? toImageUrl(value) : undefined
    if (image) return image
  }
  return (
    toImageUrl(el.attr('src')) ?? toImageUrl(firstSrcsetUrl(el.attr('srcset')))
  )
}

const createImgSource = toImageUrl => (el, url) =>
  isUnseen(el) ? undefined : findSource(el, value => toImageUrl(value, url))

module.exports = { createImgSource }
