'use strict'

const { isAudioExtension, isVideoExtension } = require('@metascraper/helpers')

const filenameOf = pathname => pathname.slice(pathname.lastIndexOf('/') + 1)

const extensionOf = pathname => {
  const filename = filenameOf(pathname)
  return filename.slice(filename.lastIndexOf('.') + 1)
}

const isMediaExtension = extension => {
  const file = `file.${extension}`
  return isVideoExtension(file) || isAudioExtension(file)
}

const isMediaPathname = pathname => isMediaExtension(extensionOf(pathname))

module.exports = { filenameOf, isMediaPathname }
