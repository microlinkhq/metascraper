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
  /^https?:\/\/fls-[a-z]+\.amazon\.[a-z.]+\/1\/batch\//i,
  /^https?:\/\/t\.co\/1\/i\/adsct/i,
  /^https?:\/\/(?:www\.)?facebook\.com\/tr\/?(?:[?#]|$)/i,
  /^https?:\/\/bat\.bing\.com\/action\//i,
  /^https?:\/\/[^/]+\/sbbi\/\?(?:[^#]*&)?sbbpg=/i
]

const BASE64_IMAGE_HEADER = /^data:image\/(gif|png)[^,]*;base64,/i

const GIF_SIGNATURE = Buffer.from('GIF8')
const PNG_SIGNATURE = Buffer.from([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a
])

const GIF_WIDTH_OFFSET = 6
const GIF_HEIGHT_OFFSET = 8
const PNG_WIDTH_OFFSET = 16
const PNG_HEIGHT_OFFSET = 20

const BASE64_CHARS_PER_BYTE_GROUP = 4
const BYTES_PER_BASE64_GROUP = 3
const IMAGE_HEADER_BASE64_LENGTH =
  Math.ceil((PNG_HEIGHT_OFFSET + 4) / BYTES_PER_BASE64_GROUP) *
  BASE64_CHARS_PER_BYTE_GROUP

const MAX_PIXEL_SIZE = 1

const DATA_SCHEME = 'data:'

const LOWERCASE_BIT = 0x20

const MAX_DATA_URI_HEADER_LENGTH = 256

const startsWith = (bytes, signature) =>
  bytes.subarray(0, signature.length).equals(signature)

const readDimensions = (format, bytes) => {
  if (
    format === 'gif' &&
    bytes.length >= GIF_HEIGHT_OFFSET + 2 &&
    startsWith(bytes, GIF_SIGNATURE)
  ) {
    return [
      bytes.readUInt16LE(GIF_WIDTH_OFFSET),
      bytes.readUInt16LE(GIF_HEIGHT_OFFSET)
    ]
  }
  if (
    format === 'png' &&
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
  const header = BASE64_IMAGE_HEADER.exec(
    value.slice(0, MAX_DATA_URI_HEADER_LENGTH)
  )
  if (!header) return false
  const payload = value.slice(
    header[0].length,
    header[0].length + IMAGE_HEADER_BASE64_LENGTH
  )
  const dimensions = readDimensions(
    header[1].toLowerCase(),
    Buffer.from(payload, 'base64')
  )
  return dimensions !== undefined && isTinyDimensions(dimensions)
}

const isPlaceholderFilename = pathname =>
  PLACEHOLDER_FILENAMES.has(filenameOf(pathname).toLowerCase())

const isBeaconUrl = url => BEACON_URLS.some(pattern => pattern.test(url.href))

const isDataUri = value => {
  if (value.length < DATA_SCHEME.length) return false
  for (let index = 0; index < DATA_SCHEME.length; index++) {
    if (
      (value.charCodeAt(index) | LOWERCASE_BIT) !==
      DATA_SCHEME.charCodeAt(index)
    ) {
      return false
    }
  }
  return true
}

const isGuessedPlaceholderUrl = url =>
  isBeaconUrl(url) || isPlaceholderFilename(url.pathname)

module.exports = {
  MAX_PIXEL_SIZE,
  isBeaconUrl,
  isDataUri,
  isGuessedPlaceholderUrl,
  isPlaceholderDataUri
}
