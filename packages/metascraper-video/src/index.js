'use strict'

const {
  $jsonld,
  $meta,
  createGetIframeCached,
  defaultGetIframe,
  toRule,
  url: urlFn,
  video,
  withIframe
} = require('@metascraper/helpers')

const toUrl = toRule(urlFn)

const OG_VIDEO_TAGS = ['og:video:secure_url', 'og:video:url', 'og:video']

const isHlsPlaylist = value =>
  typeof value === 'string' &&
  new URL(value).pathname.toLowerCase().endsWith('.m3u8')

const getMediaType = domNode => {
  const type = domNode?.attribs.type
  if (!type) return
  return type.split(';')[0]?.split('/')[1]
}

const createVideoRules = ({ playlists }) => {
  const isSkipped = playlists ? () => false : isHlsPlaylist

  const fileVideo = (src, opts) => {
    const result = video(src, opts)
    return isSkipped(result) ? undefined : result
  }

  const toVideoFromDom = toRule((domNodes, opts) => {
    const seen = new Set()
    for (const domNode of domNodes) {
      const src = domNode?.attribs.src
      const type = getMediaType(domNode)
      const key = `${src}::${type}`
      if (seen.has(key)) continue
      seen.add(key)

      const result = fileVideo(src, { type, ...opts })
      if (result !== undefined) return result
    }
  })

  return [
    ({ url, htmlDom: $ }) => {
      const opts = { url, type: $meta('og:video:type')($) }
      const src = OG_VIDEO_TAGS.map(name => $meta(name)($)).find(
        src => src && !isSkipped(video(src, opts))
      )
      return src ? video(src, opts) : undefined
    },
    ({ url, htmlDom: $ }) => {
      const src = $meta('twitter:player:stream')($)
      return src
        ? fileVideo(src, {
          url,
          type: $meta('twitter:player:stream:content_type')($)
        })
        : undefined
    },
    toRule(fileVideo)($jsonld('contentUrl')),
    toVideoFromDom($ => $('video').get()),
    toVideoFromDom($ => $('video > source').get())
  ]
}

const imageRules = [toUrl($ => $('video').attr('poster'))]

module.exports = ({ getIframe = defaultGetIframe, playlists = true } = {}) => {
  const getIframeCached = createGetIframeCached(getIframe)
  const rules = {
    image: withIframe(imageRules, getIframeCached, 'image'),
    video: withIframe(createVideoRules({ playlists }), getIframeCached, 'video')
  }

  rules.pkgName = 'metascraper-video'

  return rules
}
