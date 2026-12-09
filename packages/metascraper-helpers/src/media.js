'use strict'

const isRelativeUrl = require('is-relative-url').default
const dataUri = require('data-uri-utils')
const { chain, get } = require('lodash')
const mime = require('mime').default

const { isUrl, url, urlObject } = require('./url')

const VIDEO = 'video'
const AUDIO = 'audio'
const IMAGE = 'image'
const PDF = 'pdf'

const mimeExtension = mime.getExtension.bind(mime)

const imageExtensions = chain(require('image-extensions'))
  .concat(['avif'])
  .reduce((acc, ext) => {
    acc[ext] = IMAGE
    return acc
  }, {})
  .value()

const audioExtensions = chain(require('audio-extensions'))
  .concat(['mpga'])
  .difference(['mp4'])
  .reduce((acc, ext) => {
    acc[ext] = AUDIO
    return acc
  }, {})
  .value()

const videoExtensions = chain(require('video-extensions').default)
  .reduce((acc, ext) => {
    acc[ext] = VIDEO
    return acc
  }, {})
  .value()

const EXTENSIONS = {
  ...imageExtensions,
  ...audioExtensions,
  ...videoExtensions,
  [PDF]: PDF
}

const lastSeparatorIndex = str =>
  Math.max(str.lastIndexOf('.'), str.lastIndexOf('/'), str.lastIndexOf('\\'))

const fileExtension = (filename, opts) => {
  if (!filename) return ''
  const str = `${filename}`
  const ext = str.slice(lastSeparatorIndex(str) + 1)
  return opts?.preserveCase ? ext : ext.toLowerCase()
}

const extension = (str = '') => {
  const url = urlObject(
    str,
    isRelativeUrl(str) ? 'http://localhost' : undefined
  )
  url.hash = ''
  url.search = ''
  return fileExtension(url.toString())
}

const isExtension = (url, type, ext = extension(url)) =>
  type === EXTENSIONS[ext]

const isExtensionUrl = (url, type, { ext, ...opts } = {}) =>
  isUrl(url, opts) && isExtension(url, type, ext)

const createIsUrl = type => (url, opts) => isExtensionUrl(url, type, opts)

const isVideoUrl = createIsUrl(VIDEO)

const isAudioUrl = createIsUrl(AUDIO)

const isImageUrl = createIsUrl(IMAGE)

const isPdfUrl = createIsUrl(PDF)

const isMediaUrl = (url, opts) =>
  isImageUrl(url, opts) || isVideoUrl(url, opts) || isAudioUrl(url, opts)

const createIsExtension = type => url => isExtension(url, type)

const isVideoExtension = createIsExtension(VIDEO)

const isAudioExtension = createIsExtension(AUDIO)

const isImageExtension = createIsExtension(IMAGE)

const isPdfExtension = createIsExtension(PDF)

const isMediaExtension = url =>
  isImageExtension(url) || isVideoExtension(url) || isAudioExtension(url)

const isContentType =
  extensions =>
    ({ type = '' } = {}) =>
      extensions.some(extension => type.endsWith(extension))

const isVideoContentType = isContentType(Object.keys(videoExtensions))

const isAudioContentType = isContentType(Object.keys(audioExtensions))

const isMime = (contentType, type) =>
  type === get(EXTENSIONS, mimeExtension(contentType))

const isPlayableFile = (urlValue, ext) =>
  isExtension(urlValue, VIDEO, ext) || isExtension(urlValue, AUDIO, ext)

const isNonEmptyDataUri = urlValue =>
  dataUri.toBuffer(dataUri.normalize(urlValue)).length > 0

const image = (value, opts) => {
  const urlValue = url(value, opts)
  if (urlValue === undefined) return
  if (dataUri.test(urlValue)) {
    return isNonEmptyDataUri(urlValue) ? urlValue : undefined
  }
  return isPlayableFile(urlValue, opts?.ext) ? undefined : urlValue
}

const logo = image

const media = (urlValidator, contentTypeValidator) => (value, opts) => {
  const urlValue = url(value, opts)
  return urlValidator(urlValue, opts) || contentTypeValidator(opts)
    ? urlValue
    : undefined
}

const video = media(isVideoUrl, isVideoContentType)

const audio = media(isAudioUrl, isAudioContentType)

module.exports = {
  audio,
  audioExtensions,
  extension,
  fileExtension,
  image,
  imageExtensions,
  isAudioExtension,
  isAudioUrl,
  isImageExtension,
  isImageUrl,
  isMediaExtension,
  isMediaUrl,
  isMime,
  isPdfExtension,
  isPdfUrl,
  isVideoExtension,
  isVideoUrl,
  logo,
  mimeExtension,
  video,
  videoExtensions
}
