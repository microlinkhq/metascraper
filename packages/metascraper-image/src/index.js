'use strict'

const {
  $jsonld,
  $filter,
  $meta,
  image,
  toRule
} = require('@metascraper/helpers')

const { isPlaceholderImage } = require('./placeholder')
const { createImgSource } = require('./img')

const usefulImage = (value, opts) => {
  const result = image(value, opts)
  return result === undefined || isPlaceholderImage(result) ? undefined : result
}

const toImage = toRule(usefulImage)

const imgSource = createImgSource((value, url) => usefulImage(value, { url }))

const $img = selector => ($, url) =>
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
      toImage($img('article img')),
      toImage($img('#content img')),
      toImage($img('img[alt*="author" i]')),
      toImage($img('img'))
    ]
  }

  rules.pkgName = 'metascraper-image'

  return rules
}
