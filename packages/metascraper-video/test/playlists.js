'use strict'

const cheerio = require('cheerio')
const test = require('ava').default

const URL = 'https://example.com/watch'
const PLAYLIST = 'https://cdn.example.com/a/playlist.m3u8'
const FILE = 'https://cdn.example.com/a.mp4'

const videoOf = async (html, opts) => {
  const metascraper = require('metascraper')([require('..')(opts)])
  const { video } = await metascraper({ html, url: URL })
  return video
}

const filesOnly = html => videoOf(html, { playlists: false })

const ogVideo = (src, name = 'og:video') =>
  `<meta property="${name}" content="${src}">`

const PLAYERS = {
  'og:video': src => ogVideo(src),
  'og:video:url': src => ogVideo(src, 'og:video:url'),
  'og:video:secure_url': src => ogVideo(src, 'og:video:secure_url'),
  'twitter:player:stream': src =>
    `<meta name="twitter:player:stream" content="${src}">`,
  'json-ld contentUrl': src =>
    `<script type="application/ld+json">{"@type":"VideoObject","contentUrl":"${src}"}</script>`,
  'video src': src => `<video src="${src}"></video>`,
  'video > source': src => `<video><source src="${src}"></video>`
}

for (const [player, html] of Object.entries(PLAYERS)) {
  test(`${player} that is an HLS playlist is a video by default`, async t => {
    t.is(await videoOf(html(PLAYLIST)), PLAYLIST)
    t.is(await videoOf(html(PLAYLIST), { playlists: true }), PLAYLIST)
  })

  test(`${player} that is an HLS playlist is not a video with playlists: false`, async t => {
    t.is(await filesOnly(html(PLAYLIST)), null)
  })

  test(`${player} that is a file is a video with playlists: false`, async t => {
    t.is(await filesOnly(html(FILE)), FILE)
  })
}

test('an HLS playlist is told by its path, whatever its case or query', async t => {
  t.is(
    await filesOnly(ogVideo('https://cdn.example.com/a/PLAYLIST.M3U8?token=1')),
    null
  )
  const file = 'https://cdn.example.com/a.mp4?next=b.m3u8'
  t.is(await filesOnly(ogVideo(file)), file)
})

test('og:video is read when og:video:secure_url is an HLS playlist', async t => {
  const html = ogVideo(PLAYLIST, 'og:video:secure_url') + ogVideo(FILE)
  t.is(await videoOf(html), PLAYLIST)
  t.is(await filesOnly(html), FILE)
})

test('a later source is read when the first is an HLS playlist', async t => {
  const html = `<video><source src="${PLAYLIST}"><source src="${FILE}"></video>`
  t.is(await videoOf(html), PLAYLIST)
  t.is(await filesOnly(html), FILE)
})

test('a later video is read when the first is an HLS playlist', async t => {
  const html = `<video src="${PLAYLIST}"></video><video src="${FILE}"></video>`
  t.is(await videoOf(html), PLAYLIST)
  t.is(await filesOnly(html), FILE)
})

test('a later JSON-LD contentUrl is read when the first is an HLS playlist', async t => {
  const videoObject = src =>
    `<script type="application/ld+json">{"@type":"VideoObject","contentUrl":"${src}"}</script>`
  const html = videoObject(PLAYLIST) + videoObject(FILE)
  t.is(await videoOf(html), PLAYLIST)
  t.is(await filesOnly(html), FILE)
})

test('a nested JSON-LD contentUrl is read with playlists: false', async t => {
  const html = `<script type="application/ld+json">{"@type":"Article","video":{"@type":"VideoObject","contentUrl":"${FILE}"}}</script>`
  t.is(await videoOf(html), FILE)
  t.is(await filesOnly(html), FILE)
})

test('a candidate that is not a video reads the next one only with playlists: false', async t => {
  const html =
    ogVideo('https://cdn.example.com/page.html', 'og:video:secure_url') +
    ogVideo(FILE)
  t.is(await videoOf(html), null)
  t.is(await filesOnly(html), FILE)
})

test('a later rule is read when an earlier one names an HLS playlist', async t => {
  const html = ogVideo(PLAYLIST) + `<video src="${FILE}"></video>`
  t.is(await filesOnly(html), FILE)
})

test('an iframe that names an HLS playlist is not a video with playlists: false', async t => {
  const html = '<iframe src="https://player.example.com/embed/1"></iframe>'
  const getIframe = embedded => async () => cheerio.load(embedded)

  t.is(
    await videoOf(html, { getIframe: getIframe(ogVideo(PLAYLIST)) }),
    PLAYLIST
  )
  t.is(
    await videoOf(html, {
      getIframe: getIframe(ogVideo(PLAYLIST)),
      playlists: false
    }),
    null
  )
  t.is(
    await videoOf(html, {
      getIframe: getIframe(ogVideo(FILE)),
      playlists: false
    }),
    FILE
  )
})
