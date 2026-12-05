'use strict'

const { isAudioExtension, isVideoExtension } = require('@metascraper/helpers')

const filenameOf = pathname => pathname.slice(pathname.lastIndexOf('/') + 1)

const extensionOf = pathname => {
  const filename = filenameOf(pathname)
  const dot = filename.lastIndexOf('.')
  return dot === -1 ? '' : filename.slice(dot + 1)
}

const isMediaExtension = extension => {
  if (extension === '') return false
  const file = `file.${extension}`
  return isVideoExtension(file) || isAudioExtension(file)
}

const isMediaPathname = pathname => isMediaExtension(extensionOf(pathname))

module.exports = { filenameOf, isMediaPathname }
