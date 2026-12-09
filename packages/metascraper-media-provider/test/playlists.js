'use strict'

const test = require('ava').default

const createRules = require('../src')
const { getAudio, getVideo } = require('../src')

const hlsOnlyTrack = require('./fixtures/provider/soundcloud-flickermood.json')
const previewTrack = require('./fixtures/provider/soundcloud-wake-me-up.json')
const hlsOnlyVideo = require('./fixtures/provider/vimeo-m3u8.json')

const isPlaylist = url => new URL(url).pathname.endsWith('.m3u8')

const withLouderPlaylist = track => ({
  ...track,
  formats: track.formats.map(format =>
    format.protocol === 'http' ? format : { ...format, abr: format.abr * 2 }
  )
})

test('audio is the best playlist by default when the track is only served as HLS', t => {
  const audio = getAudio(hlsOnlyTrack)
  t.true(isPlaylist(audio))
  t.true(audio.includes('/aac_160k/'))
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

  t.is(await rules.audio({ url: 'https://soundcloud.com/forss/flickermood' }), undefined)
  t.is(await rules.video({ url: 'https://soundcloud.com/forss/flickermood' }), undefined)
  t.false(seenArgs.some(args => 'playlists' in args))
})
