'use strict'

const { $meta, memoizeOne, normalizeUrl } = require('@metascraper/helpers')
const { escape, map } = require('lodash')

const getPlayerUrl = memoizeOne((url, $) => {
  const playerUrl = $meta('twitter:player')($)
  return playerUrl && normalizeUrl(url, playerUrl)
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
          value === undefined ? value : `${key}="${escape(value)}"`
      )
        .filter(Boolean)
        .join(' ')

      return `<iframe src="${playerUrl}" frameborder="0" scrolling="no" ${props}></iframe>`
    }

fromTwitter.test = (url, $) => getPlayerUrl(url, $) !== undefined

module.exports = fromTwitter
module.exports.getPlayerUrl = getPlayerUrl
