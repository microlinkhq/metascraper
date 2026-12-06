'use strict'

const { isAudioExtension, isVideoExtension } = require('@metascraper/helpers')

const filenameOf = pathname => pathname.slice(pathname.lastIndexOf('/') + 1)

const isMediaPathname = pathname => {
  const filename = filenameOf(pathname)
  return isVideoExtension(filename) || isAudioExtension(filename)
}

module.exports = { filenameOf, isMediaPathname }
