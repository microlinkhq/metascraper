'use strict'

const {
  createIframeBundle,
  image,
  mediaRules,
  toRule
} = require('@metascraper/helpers')

module.exports = ({ playlists = true, ...opts } = {}) =>
  createIframeBundle('metascraper-video', {
    image: [toRule(image)($ => $('video').attr('poster'))],
    video: mediaRules('video', { playlists })
  })(opts)
