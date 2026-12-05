'use strict'

const { isAudioExtension, isVideoExtension } = require('@metascraper/helpers')

const MAX_EXTENSION_LENGTH = 8

const MAX_CACHED_EXTENSIONS = 256

const mediaExtensionCache = new Map()

const filenameOf = pathname => pathname.slice(pathname.lastIndexOf('/') + 1)

const extensionOf = pathname => {
  const filename = filenameOf(pathname)
  const dot = filename.lastIndexOf('.')
  return dot === -1 ? '' : filename.slice(dot + 1).toLowerCase()
}

const lookupMediaExtension = extension => {
  const file = `file.${extension}`
  return isVideoExtension(file) || isAudioExtension(file)
}

const isMediaExtension = extension => {
  if (extension === '' || extension.length > MAX_EXTENSION_LENGTH) return false
  const cached = mediaExtensionCache.get(extension)
  if (cached !== undefined) return cached
  const isMedia = lookupMediaExtension(extension)
  if (mediaExtensionCache.size < MAX_CACHED_EXTENSIONS) {
    mediaExtensionCache.set(extension, isMedia)
  }
  return isMedia
}

const isMediaPathname = pathname => isMediaExtension(extensionOf(pathname))

module.exports = { filenameOf, isMediaPathname }
