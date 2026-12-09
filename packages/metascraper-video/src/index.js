'use strict'

const {
  createIframeBundle,
  mediaRules,
  toRule,
  url
} = require('@metascraper/helpers')

module.exports = createIframeBundle('metascraper-video', {
  image: [toRule(url)($ => $('video').attr('poster'))],
  video: mediaRules('video')
})
