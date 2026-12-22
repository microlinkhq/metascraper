'use strict'

const { $meta, $metaAll } = require('./dom')
const { $jsonld, $jsonldValues } = require('./jsonld')
const {
  audio,
  audioExtensions,
  imageExtensions,
  video,
  videoExtensions
} = require('./media')
const { toRule } = require('./rule')

const validatorByKind = { audio, video }

const typeAliasesByKind = {
  audio: { 'audio/mpeg': 'mp3', 'audio/mp4': 'mp3', 'audio/webm': 'mp3' },
  video: {}
}

const domSubtypeAliasesByKind = {
  audio: { mpeg: 'mp3', mp4: 'mp3' },
  video: {}
}

const withoutParameters = type => type?.split(';')[0]

const essenceOf = type => withoutParameters(type)?.trim().toLowerCase()

const aliasOf = (aliases, key) =>
  Object.hasOwn(aliases, key) ? aliases[key] : undefined

const PLAYLIST_EXTENSIONS = new Set(['m3u8', 'mpd', 'f4m'])

const MEDIA_EXTENSIONS = new Set(
  Object.keys({ ...imageExtensions, ...audioExtensions, ...videoExtensions })
)

const pathExtension = value =>
  URL.parse(value)?.pathname.split('.').pop().toLowerCase()

const isPlaylist = (value, { type = '' }) => {
  const extension = pathExtension(value)
  return (
    PLAYLIST_EXTENSIONS.has(extension) ||
    (!MEDIA_EXTENSIONS.has(extension) && type.endsWith('m3u8'))
  )
}

const mediaRules = (kind, { playlists = true } = {}) => {
  if (!Object.hasOwn(validatorByKind, kind)) {
    throw new TypeError(`mediaRules kind must be audio or video, got ${kind}`)
  }
  const validate = validatorByKind[kind]
  const typeAliases = typeAliasesByKind[kind]
  const domSubtypeAliases = domSubtypeAliasesByKind[kind]

  const metaTypeOf = type => aliasOf(typeAliases, essenceOf(type)) ?? type

  const domTypeOf = domNode => {
    const type = withoutParameters(domNode?.attribs.type)
    const subtype = type?.split('/')[1]
    return (
      aliasOf(typeAliases, essenceOf(type)) ??
      aliasOf(domSubtypeAliases, subtype) ??
      subtype
    )
  }

  const isSkipped = playlists ? () => false : isPlaylist

  const metaValues = playlists ? name => $ => [$meta(name)($)] : $metaAll

  const validateFile = (src, opts) => {
    const result = validate(src, opts)
    return isSkipped(result, opts) ? undefined : result
  }

  const firstFile = (srcs, opts) => {
    for (const src of srcs) {
      const result = validateFile(src, opts)
      if (result !== undefined || playlists) return result
    }
  }

  const fromMeta =
    (getSrcs, typeProperty) =>
      ({ url, htmlDom: $ }) => {
        const srcs = getSrcs($).filter(Boolean)
        return srcs.length > 0
          ? firstFile(srcs, { url, type: metaTypeOf($meta(typeProperty)($)) })
          : undefined
      }

  function * jsonldSrcs ($) {
    yield $jsonld('contentUrl')($)
    yield * $jsonldValues('contentUrl')($)
  }

  const fromJsonld = ({ url, htmlDom: $ }) => firstFile(jsonldSrcs($), { url })

  const fromDom = toRule((domNodes, opts) => {
    for (const domNode of domNodes) {
      const result = validateFile(domNode?.attribs.src, {
        type: domTypeOf(domNode),
        ...opts
      })
      if (result !== undefined) return result
    }
  })

  return [
    fromMeta(
      $ => [
        ...metaValues(`og:${kind}:secure_url`)($),
        ...metaValues(`og:${kind}:url`)($),
        ...metaValues(`og:${kind}`)($)
      ],
      `og:${kind}:type`
    ),
    fromMeta(
      metaValues('twitter:player:stream'),
      'twitter:player:stream:content_type'
    ),
    fromJsonld,
    fromDom($ => $(kind).get()),
    fromDom($ => $(`${kind} > source`).get())
  ]
}

module.exports = { mediaRules }
