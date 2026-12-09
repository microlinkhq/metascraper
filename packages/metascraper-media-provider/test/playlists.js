'use strict'

const test = require('ava').default

const createRules = require('../src')
const { getAudio, getVideo } = require('../src')

const hlsOnlyTrack = require('./fixtures/provider/soundcloud-flickermood.json')
const previewTrack = require('./fixtures/provider/soundcloud-wake-me-up.json')
const hlsOnlyVideo = require('./fixtures/provider/vimeo-m3u8.json')
const dashAudioVideo = require('./fixtures/provider/vimeo.json')
const podcast = require('./fixtures/provider/acast.json')
const fileVideo = require('./fixtures/provider/twitter.json')

const YT_DLP_STREAMING_PROTOCOLS = [
  'rtmp',
  'rtmpe',
  'rtmp_ffmpeg',
  'm3u8_native',
  'm3u8',
  'f4m',
  'http_dash_segments',
  'http_dash_segments_generator',
  'ism',
  'mhtml',
  'niconico_live',
  'fc2_live',
  'websocket_frag',
  'youtube_live_chat',
  'youtube_live_chat_replay',
  'bunnycdn',
  'soopvod'
]

const isPlaylist = url => new URL(url).pathname.endsWith('.m3u8')

const withLouderPlaylist = track => ({
  ...track,
  formats: track.formats.map(format =>
    format.protocol === 'http' ? format : { ...format, abr: format.abr * 2 }
  )
})

const withProtocol = (media, protocol) => ({
  ...media,
  formats: media.formats.map(format => ({ ...format, protocol }))
})

const withoutPlaylistExtension = track => ({
  ...track,
  formats: track.formats.map(format => ({
    ...format,
    url: format.url.replace('/playlist.m3u8', '/playlist')
  }))
})

const rulesFor = (media, opts) =>
  createRules({ ...opts, run: async () => media })

test('audio is the best playlist by default when the track is only served as HLS', t => {
  const audio = getAudio(hlsOnlyTrack)
  t.true(isPlaylist(audio))
  t.true(audio.includes('/aac_160k/'))
})

test('audio is the best playlist with playlists explicitly enabled', t => {
  t.true(isPlaylist(getAudio(hlsOnlyTrack, { playlists: true })))
})

test('audio is undefined without playlists when the track is only served as HLS', t => {
  t.is(getAudio(hlsOnlyTrack, { playlists: false }), undefined)
})

test('audio without playlists falls back to the file when a playlist has a higher bitrate', t => {
  const track = withLouderPlaylist(previewTrack)
  t.true(isPlaylist(getAudio(track)))
  t.is(
    getAudio(track, { playlists: false }),
    'https://cf-preview-media.sndcdn.com/preview/0/30/BQTNSzapM7ok.128.mp3'
  )
})

test('video falls back to the manifest by default and is undefined without playlists', t => {
  t.true(isPlaylist(getVideo(hlsOnlyVideo)))
  t.is(getVideo(hlsOnlyVideo, { playlists: false }), undefined)
})

test('the playlists option reaches the rules and never yt-dlp', async t => {
  const seenArgs = []
  const rules = createRules({
    playlists: false,
    run: async (_url, flags, opts) => {
      seenArgs.push(flags, opts)
      return hlsOnlyTrack
    }
  })

  t.is(
    await rules.audio({ url: 'https://soundcloud.com/forss/flickermood' }),
    undefined
  )
  t.is(
    await rules.video({ url: 'https://soundcloud.com/forss/flickermood' }),
    undefined
  )
  t.false(seenArgs.some(args => 'playlists' in args))
  t.is(
    await rulesFor(hlsOnlyVideo, { playlists: false }).video({
      url: 'https://vimeo.com/1'
    }),
    undefined
  )
})

test('audio without playlists skips DASH manifests', t => {
  t.true(new URL(getAudio(dashAudioVideo)).pathname.endsWith('.mpd'))
  t.is(getAudio(dashAudioVideo, { playlists: false }), undefined)
})

test('audio without playlists skips HLS formats whose URL has no .m3u8 extension', t => {
  const track = withoutPlaylistExtension(hlsOnlyTrack)
  t.truthy(getAudio(track))
  t.is(getAudio(track, { playlists: false }), undefined)
})

test('audio without playlists skips .m3u8 and .mpd URLs even when served over https', t => {
  t.is(
    getAudio(withProtocol(hlsOnlyTrack, 'https'), { playlists: false }),
    undefined
  )
  t.is(
    getAudio(withProtocol(dashAudioVideo, 'https'), { playlists: false }),
    undefined
  )
})

test('audio without playlists keeps files served over https or with no protocol', t => {
  const expected = getAudio(podcast)
  t.truthy(expected)
  t.is(getAudio(podcast, { playlists: false }), expected)
  t.is(podcast.protocol, 'https')
  for (const protocol of [undefined, null]) {
    t.is(getAudio({ ...podcast, protocol }, { playlists: false }), expected)
  }
})

test('audio without playlists skips manifest URLs that have no protocol', t => {
  for (const extension of ['.m3u8', '.mpd', '.f4m']) {
    const manifest = {
      ...podcast,
      protocol: undefined,
      url: `${podcast.url}${extension}`
    }
    t.truthy(getAudio(manifest), extension)
    t.is(getAudio(manifest, { playlists: false }), undefined, extension)
  }
})

test('without playlists every yt-dlp streaming protocol is skipped', t => {
  for (const protocol of YT_DLP_STREAMING_PROTOCOLS) {
    t.is(
      getAudio({ ...podcast, protocol }, { playlists: false }),
      undefined,
      protocol
    )
    t.is(
      getVideo(withProtocol(fileVideo, protocol), { playlists: false }),
      undefined,
      protocol
    )
  }
})

test('video without playlists keeps files served over https', t => {
  const expected = getVideo(fileVideo)
  t.truthy(expected)
  t.is(getVideo(fileVideo, { playlists: false }), expected)
  t.is(
    getVideo(withProtocol(fileVideo, 'https'), { playlists: false }),
    expected
  )
})

test('the rules allow playlists by default and when enabled', async t => {
  const url = 'https://soundcloud.com/forss/flickermood'
  for (const opts of [undefined, { playlists: true }]) {
    t.true(isPlaylist(await rulesFor(hlsOnlyTrack, opts).audio({ url })))
    t.true(isPlaylist(await rulesFor(hlsOnlyVideo, opts).video({ url })))
  }
})
