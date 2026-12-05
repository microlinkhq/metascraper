'use strict'

const { isAudioExtension, isVideoExtension } = require('@metascraper/helpers')

const MAX_EXTENSION_LENGTH = 8

const MAX_CACHED_EXTENSIONS = 256

const mediaExtensionCache = new Map()

const pathEndOf = url => {
  const query = url.indexOf('?')
  const hash = url.indexOf('#')
  if (query === -1) return hash === -1 ? url.length : hash
  return hash === -1 ? query : Math.min(query, hash)
}

const filenameOf = url => {
  const end = pathEndOf(url)
  return url.slice(url.lastIndexOf('/', end - 1) + 1, end)
}

const isHostOnly = url => {
  const authority = url.indexOf('//')
  return (
    authority !== -1 &&
    url.lastIndexOf('/', pathEndOf(url) - 1) <= authority + 1
  )
}

const extensionOf = url => {
  const filename = isHostOnly(url) ? '' : filenameOf(url)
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

const isMediaPath = url => isMediaExtension(extensionOf(url))

module.exports = { filenameOf, isMediaPath }
