'use strict'

const { isString } = require('lodash')

const { getUrls } = require('./get-urls')
const {
  absoluteUrl,
  isUrl,
  isUrlOnDomains,
  normalizeUrl,
  parseUrl,
  protocol,
  sanetizeUrl,
  url
} = require('./url')
const {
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
} = require('./media')
const {
  author,
  description,
  isAuthor,
  iso6393,
  lang,
  publisher,
  title,
  titleize
} = require('./text')
const { date } = require('./date')
const { memoizeOne } = require('./memoize')
const { $jsonld, jsonld } = require('./jsonld')
const { $filter, $meta, getHtml } = require('./dom')
const { composeRule, findRule, has, toRule, validator } = require('./rule')
const { mediaRules } = require('./media-rules')
const {
  createGetIframeCached,
  createIframeBundle,
  defaultGetIframe,
  loadIframe,
  withIframe
} = require('./iframe')

module.exports = {
  $filter,
  $jsonld,
  $meta,
  absoluteUrl,
  audio,
  audioExtensions,
  author,
  composeRule,
  createGetIframeCached,
  createIframeBundle,
  date,
  defaultGetIframe,
  description,
  extension,
  fileExtension,
  findRule,
  getHtml,
  getUrls,
  has,
  image,
  imageExtensions,
  isAudioExtension,
  isAudioUrl,
  isAuthor,
  isImageExtension,
  isImageUrl,
  isMediaExtension,
  isMediaUrl,
  isMime,
  isPdfExtension,
  isPdfUrl,
  isString,
  isUrl,
  isUrlOnDomains,
  isVideoExtension,
  isVideoUrl,
  iso6393,
  jsonld,
  lang,
  loadIframe,
  logo,
  mediaRules,
  memoizeOne,
  mimeExtension,
  normalizeUrl,
  parseUrl,
  protocol,
  publisher,
  sanetizeUrl,
  title,
  titleize,
  toRule,
  url,
  validator,
  video,
  videoExtensions,
  withIframe
}
