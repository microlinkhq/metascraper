'use strict'

const {
  createIframeBundle,
  image,
  mediaRules,
  toRule
} = require('@metascraper/helpers')

module.exports = createIframeBundle('metascraper-video', {
  image: [toRule(image)($ => $('video').attr('poster'))],
  video: mediaRules('video')
})
