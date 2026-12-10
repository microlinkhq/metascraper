'use strict'

const {
  $filter,
  audio,
  createIframeBundle,
  mediaRules
} = require('@metascraper/helpers')

module.exports = createIframeBundle('metascraper-audio', {
  audio: [
    ...mediaRules('audio'),
    ({ htmlDom: $, url }) =>
      $filter($, $('a[href]'), el => audio(el.attr('href'), { url }))
  ]
})
