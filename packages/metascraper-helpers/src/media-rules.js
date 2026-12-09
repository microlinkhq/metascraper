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

const subtypeAliasesByKind = {
  audio: { mpeg: 'mp3', mp4: 'mp3' },
  video: {}
}

const subtypeOf = domNode => domNode?.attribs.type?.split(';')[0]?.split('/')[1]

const PLAYLIST_EXTENSIONS = new Set(['m3u8', 'mpd', 'f4m'])

const MEDIA_EXTENSIONS = new Set(
  Object.keys({ ...imageExtensions, ...audioExtensions, ...videoExtensions })
)

const pathExtension = value => {
  const segment = URL.parse(value)?.pathname.split('/').pop() ?? ''
  return segment.includes('.') ? segment.split('.').pop().toLowerCase() : ''
}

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
  const typeAliases = subtypeAliasesByKind[kind]

  const typeOf = domNode => {
    const subtype = subtypeOf(domNode)
    return Object.hasOwn(typeAliases, subtype) ? typeAliases[subtype] : subtype
  }

  const isSkipped = playlists ? () => false : isPlaylist

  const metaValues = playlists ? name => $ => [$meta(name)($)] : $metaAll

  const validateFile = (src, opts) => {
    const result = validate(src, opts)
    return isSkipped(result, opts) ? undefined : result
  }

  const firstFile = (srcs, opts) => {
    for (const src of playlists ? srcs.slice(0, 1) : srcs) {
      const result = validateFile(src, opts)
      if (result !== undefined) return result
    }
  }

  const fromMeta =
    (getSrcs, typeProperty) =>
      ({ url, htmlDom: $ }) => {
        const srcs = getSrcs($).filter(Boolean)
        return srcs.length > 0
          ? firstFile(srcs, { url, type: $meta(typeProperty)($) })
          : undefined
      }

  const fromJsonld = ({ url, htmlDom: $ }) =>
    firstFile([$jsonld('contentUrl')($), ...$jsonldValues('contentUrl')($)], {
      url
    })

  const fromDom = toRule((domNodes, opts) => {
    for (const domNode of domNodes) {
      const result = validateFile(domNode?.attribs.src, {
        type: typeOf(domNode),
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
