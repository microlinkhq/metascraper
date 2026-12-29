'use strict'

const test = require('ava').default

const helpers = require('..')

const PUBLIC_EXPORTS = [
  '$filter',
  '$jsonld',
  '$meta',
  '$withinItemprop',
  '$withinMeta',
  'audio',
  'audioExtensions',
  'author',
  'composeRule',
  'createGetIframeCached',
  'createIframeBundle',
  'date',
  'defaultGetIframe',
  'description',
  'extension',
  'findRule',
  'getHtml',
  'getUrls',
  'has',
  'image',
  'imageExtensions',
  'isAudioExtension',
  'isMediaUrl',
  'isMime',
  'isPdfUrl',
  'isUrl',
  'isUrlOnDomains',
  'isVideoExtension',
  'iso6393',
  'lang',
  'loadIframe',
  'logo',
  'mediaRules',
  'memoizeOne',
  'mimeExtension',
  'normalizeUrl',
  'parseUrl',
  'protocol',
  'publicGotOptions',
  'publisher',
  'reuseSearches',
  'sanetizeUrl',
  'title',
  'toRule',
  'url',
  'validator',
  'video',
  'videoExtensions',
  'withIframe'
]

test('the public exports are exactly the documented surface', t => {
  t.deepEqual(Object.keys(helpers).sort(), PUBLIC_EXPORTS)
})
