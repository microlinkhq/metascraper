'use strict'

const { $meta } = require('./dom')
const { $jsonld } = require('./jsonld')
const { audio, video } = require('./media')
const { toRule } = require('./rule')

const validatorByKind = { audio, video }

const subtypeAliasesByKind = {
  audio: { mpeg: 'mp3', mp4: 'mp3' },
  video: {}
}

const subtypeOf = domNode => domNode?.attribs.type?.split(';')[0]?.split('/')[1]

const mediaRules = kind => {
  if (!Object.hasOwn(validatorByKind, kind)) {
    throw new TypeError(`mediaRules kind must be audio or video, got ${kind}`)
  }
  const validate = validatorByKind[kind]
  const typeAliases = subtypeAliasesByKind[kind]

  const typeOf = domNode => {
    const subtype = subtypeOf(domNode)
    return Object.hasOwn(typeAliases, subtype) ? typeAliases[subtype] : subtype
  }

  const fromMeta =
    (getSrc, typeProperty) =>
      ({ url, htmlDom: $ }) => {
        const src = getSrc($)
        return src
          ? validate(src, { url, type: $meta(typeProperty)($) })
          : undefined
      }

  const fromDom = toRule((domNodes, opts) => {
    const seen = new Set()
    for (const domNode of domNodes) {
      const src = domNode?.attribs.src
      const type = typeOf(domNode)
      const key = `${src}::${type}`
      if (seen.has(key)) continue
      seen.add(key)

      const result = validate(src, { type, ...opts })
      if (result !== undefined) return result
    }
  })

  return [
    fromMeta(
      $ =>
        $meta(`og:${kind}:secure_url`)($) ||
        $meta(`og:${kind}:url`)($) ||
        $meta(`og:${kind}`)($),
      `og:${kind}:type`
    ),
    fromMeta(
      $meta('twitter:player:stream'),
      'twitter:player:stream:content_type'
    ),
    toRule(validate)($jsonld('contentUrl')),
    fromDom($ => $(kind).get()),
    fromDom($ => $(`${kind} > source`).get())
  ]
}

module.exports = { mediaRules }
