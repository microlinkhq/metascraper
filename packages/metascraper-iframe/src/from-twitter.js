'use strict'

const {
  $meta,
  memoizeOne,
  normalizeUrl,
  protocol
} = require('@metascraper/helpers')
const { escape, map } = require('lodash')

const EMBEDDABLE_PROTOCOLS = ['http', 'https']

const ATTRIBUTE_NAME = /^[a-z][\w.:-]*$/i

const getPlayerUrl = memoizeOne((url, $) => {
  const playerUrl = $meta('twitter:player')($)
  if (!playerUrl) return
  const resolvedUrl = normalizeUrl(url, playerUrl)
  if (EMBEDDABLE_PROTOCOLS.includes(protocol(resolvedUrl))) return resolvedUrl
}, memoizeOne.EqualityUrlAndHtmlDom)

const playerWidth = $ => $meta('twitter:player:width')($)

const playerHeight = $ => $meta('twitter:player:height')($)

const fromTwitter =
  () =>
    async ({ htmlDom, url, iframe }) => {
      const playerUrl = getPlayerUrl(url, htmlDom)
      if (!playerUrl) return

      const props = map(
        { width: playerWidth(htmlDom), height: playerHeight(htmlDom), ...iframe },
        (value, key) =>
          value === undefined || !ATTRIBUTE_NAME.test(key)
            ? undefined
            : `${key}="${escape(String(value))}"`
      )
        .filter(Boolean)
        .join(' ')

      return `<iframe src="${escape(
      playerUrl
    )}" frameborder="0" scrolling="no" ${props}></iframe>`
    }

fromTwitter.test = (url, $) => getPlayerUrl(url, $) !== undefined

module.exports = fromTwitter
module.exports.getPlayerUrl = getPlayerUrl
