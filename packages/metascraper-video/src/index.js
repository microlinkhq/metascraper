'use strict'

const {
  createIframeBundle,
  mediaRules,
  toRule,
  url
} = require('@metascraper/helpers')

module.exports = ({ playlists = true, ...opts } = {}) =>
  createIframeBundle('metascraper-video', {
    image: [toRule(url)($ => $('video').attr('poster'))],
    video: mediaRules('video', { playlists })
  })(opts)
