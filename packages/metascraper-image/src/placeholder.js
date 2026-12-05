'use strict'

const { filenameOf } = require('./media')

const PLACEHOLDER_FILENAMES = new Set([
  '1x1.gif',
  '1x1.png',
  'blank.gif',
  'blank.png',
  'pixel.gif',
  'pixel.png',
  'spacer.gif',
  'spacer.png',
  'transparent.gif',
  'transparent.png'
])

const BEACON_URLS = [
  /^https?:\/\/fls-[a-z]+\.amazon\.[a-z.]+\/1\/batch\//,
  /^https?:\/\/t\.co\/1\/i\/adsct/,
  /^https?:\/\/(?:www\.)?facebook\.com\/tr\/?(?:[?#]|$)/,
  /^https?:\/\/bat\.bing\.com\/action\//,
  /^https?:\/\/[^/]+\/sbbi\/\?(?:[^#]*&)?sbbpg=/
]

const BASE64_IMAGE_HEADER = /^data:image\/(?:gif|png)[^,]*;base64,/i

const GIF_SIGNATURE = Buffer.from('GIF8')
const PNG_SIGNATURE = Buffer.from([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a
])

const GIF_WIDTH_OFFSET = 6
const GIF_HEIGHT_OFFSET = 8
const PNG_WIDTH_OFFSET = 16
const PNG_HEIGHT_OFFSET = 20

const MAX_PIXEL_SIZE = 1

const DATA_SCHEME = 'data:'

const startsWith = (bytes, signature) =>
  bytes.subarray(0, signature.length).equals(signature)

const readDimensions = bytes => {
  if (
    bytes.length >= GIF_HEIGHT_OFFSET + 2 &&
    startsWith(bytes, GIF_SIGNATURE)
  ) {
    return [
      bytes.readUInt16LE(GIF_WIDTH_OFFSET),
      bytes.readUInt16LE(GIF_HEIGHT_OFFSET)
    ]
  }
  if (
    bytes.length >= PNG_HEIGHT_OFFSET + 4 &&
    startsWith(bytes, PNG_SIGNATURE)
  ) {
    return [
      bytes.readUInt32BE(PNG_WIDTH_OFFSET),
      bytes.readUInt32BE(PNG_HEIGHT_OFFSET)
    ]
  }
}

const isTinyDimensions = ([width, height]) =>
  width <= MAX_PIXEL_SIZE && height <= MAX_PIXEL_SIZE

const isPlaceholderDataUri = value => {
  const header = BASE64_IMAGE_HEADER.exec(value)
  if (!header) return false
  const payload = value.slice(header[0].length)
  const dimensions = readDimensions(Buffer.from(payload, 'base64'))
  return dimensions !== undefined && isTinyDimensions(dimensions)
}

const isPlaceholderFilename = pathname =>
  PLACEHOLDER_FILENAMES.has(filenameOf(pathname).toLowerCase())

const isBeaconUrl = url => BEACON_URLS.some(pattern => pattern.test(url.href))

const isDataUri = value =>
  value.slice(0, DATA_SCHEME.length).toLowerCase() === DATA_SCHEME

const hasLowercaseDataScheme = value => value.startsWith(DATA_SCHEME)

const IMAGE_MEDIA_TYPE = 'image/'

const mediaTypeOf = dataUri => {
  const comma = dataUri.indexOf(',')
  const header = dataUri.slice(
    DATA_SCHEME.length,
    comma === -1 ? dataUri.length : comma
  )
  return header.split(';', 1)[0].toLowerCase()
}

const isImageDataUri = value => mediaTypeOf(value).startsWith(IMAGE_MEDIA_TYPE)

const isGuessedPlaceholderUrl = url =>
  isBeaconUrl(url) || isPlaceholderFilename(url.pathname)

module.exports = {
  MAX_PIXEL_SIZE,
  isBeaconUrl,
  hasLowercaseDataScheme,
  isDataUri,
  isGuessedPlaceholderUrl,
  isImageDataUri,
  isPlaceholderDataUri
}
