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

const IMAGE_DATA_PREFIX = 'data:image/'

const decodePercentEscapes = value => {
  try {
    return decodeURIComponent(value)
  } catch (_) {
    return value
  }
}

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
  const payload = decodePercentEscapes(value.slice(header[0].length))
  const dimensions = readDimensions(Buffer.from(payload, 'base64'))
  return dimensions !== undefined && isTinyDimensions(dimensions)
}

const isPlaceholderFilename = pathname =>
  PLACEHOLDER_FILENAMES.has(filenameOf(pathname).toLowerCase())

const isBeaconUrl = url => BEACON_URLS.some(pattern => pattern.test(url.href))

const startsWithIgnoringCase = (value, prefix) =>
  value.slice(0, prefix.length).toLowerCase() === prefix

const isDataUri = value => startsWithIgnoringCase(value, DATA_SCHEME)

const hasLowercaseDataScheme = value => value.startsWith(DATA_SCHEME)

const subtypeOf = value => {
  const comma = value.indexOf(',')
  if (comma === -1) return ''
  return value.slice(IMAGE_DATA_PREFIX.length, comma).split(';', 1)[0]
}

const isImageDataUri = value =>
  startsWithIgnoringCase(value, IMAGE_DATA_PREFIX) && subtypeOf(value) !== ''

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
