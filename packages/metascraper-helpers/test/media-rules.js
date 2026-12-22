'use strict'

const cheerio = require('cheerio')
const test = require('ava').default

const { createIframeBundle, findRule, mediaRules } = require('..')

const url = 'https://example.com'

const scrape = (html, rules) =>
  findRule(rules, { htmlDom: cheerio.load(html), url }, 'media')

test('og beats twitter, jsonld, and the DOM', async t => {
  const html = `
    <video src="/dom.mp4"></video>
    <script type="application/ld+json">{"contentUrl":"/jsonld.mp4"}</script>
    <meta name="twitter:player:stream" content="/stream.mp4">
    <meta property="og:video" content="/og.mp4">
  `
  t.is(await scrape(html, mediaRules('video')), `${url}/og.mp4`)
})

test('the kind picks the og prefix and the DOM tag', async t => {
  const html =
    '<meta property="og:video" content="/v.mp4"><audio src="/a.mp3"></audio>'
  t.is(await scrape(html, mediaRules('audio')), `${url}/a.mp3`)
})

const AUDIO_TYPE_SPELLINGS = [
  'audio/mpeg',
  'audio/mp4',
  'audio/webm',
  'AUDIO/MPEG',
  'Audio/Mp4',
  'audio/WebM',
  ' audio/mpeg ',
  'audio/mpeg; charset=binary',
  'audio/mpeg ; charset=binary'
]

test('audio accepts an mpeg, mp4 or webm DOM subtype', async t => {
  for (const type of AUDIO_TYPE_SPELLINGS) {
    const html = `<audio src="/stream" type="${type}"></audio>`
    t.is(await scrape(html, mediaRules('audio')), `${url}/stream`)
  }
})

test('an audio element keeps its answer for a video type', async t => {
  for (const [type, expected] of [
    ['video/mp4', `${url}/stream`],
    ['video/mpeg', `${url}/stream`],
    ['video/webm', undefined]
  ]) {
    for (const html of [
      `<audio src="/stream" type="${type}"></audio>`,
      `<audio><source src="/stream" type="${type}"></audio>`
    ]) {
      t.is(await scrape(html, mediaRules('audio')), expected, html)
    }
  }
})

test('a DOM type ignores its parameters', async t => {
  for (const [kind, type] of [
    ['audio', 'audio/ogg; codecs=opus'],
    ['video', 'video/mp4; codecs=avc1']
  ]) {
    const html = `<${kind} src="/stream" type="${type}"></${kind}>`
    t.is(await scrape(html, mediaRules(kind)), `${url}/stream`, type)
  }
})

test('video keeps the DOM subtype as is', async t => {
  const html = '<video src="/stream" type="video/mpeg"></video>'
  t.is(await scrape(html, mediaRules('video')), `${url}/stream`)
  t.is(
    await scrape(
      '<video src="/stream" type="video/mp3"></video>',
      mediaRules('video')
    ),
    undefined
  )
})

const AUDIO_META = {
  'og:audio': 'og:audio:type',
  'og:audio:secure_url': 'og:audio:type',
  'og:audio:url': 'og:audio:type',
  'twitter:player:stream': 'twitter:player:stream:content_type'
}

const typedMeta = (name, typeName, type) =>
  `<meta property="${name}" content="/stream"><meta property="${typeName}" content="${type}">`

for (const [name, typeName] of Object.entries(AUDIO_META)) {
  test(`${name} without a file extension is told by its audio type`, async t => {
    for (const type of [...AUDIO_TYPE_SPELLINGS, 'audio/mp3', 'mp3']) {
      const html = typedMeta(name, typeName, type)
      t.is(await scrape(html, mediaRules('audio')), `${url}/stream`, type)
    }
  })

  test(`${name} without a file extension is not audio for another type`, async t => {
    for (const type of [
      'video/mp4',
      'video/mpeg',
      'video/webm',
      'text/html',
      'audio/constructor'
    ]) {
      const html = typedMeta(name, typeName, type)
      t.is(await scrape(html, mediaRules('audio')), undefined, type)
    }
  })
}

test('video meta tags keep their type as is', async t => {
  for (const [name, typeName] of [
    ['og:video', 'og:video:type'],
    ['og:video:secure_url', 'og:video:type'],
    ['og:video:url', 'og:video:type'],
    ['twitter:player:stream', 'twitter:player:stream:content_type']
  ]) {
    for (const [type, expected] of [
      ['video/mp4', `${url}/stream`],
      ['video/mpeg', `${url}/stream`],
      ['video/webm', `${url}/stream`],
      ['mp4', `${url}/stream`],
      ['video/mp3', undefined],
      ['video/mp4; codecs=avc1', undefined]
    ]) {
      const html = typedMeta(name, typeName, type)
      t.is(await scrape(html, mediaRules('video')), expected, `${name} ${type}`)
    }
  }
})

test('subtype aliases ignore inherited keys', async t => {
  for (const type of ['audio/constructor', 'constructor']) {
    const html = `<audio src="/stream" type="${type}"></audio><audio src="/b.mp3"></audio>`
    t.is(await scrape(html, mediaRules('audio')), `${url}/b.mp3`, type)
  }
})

const PLAYLIST = 'https://cdn.example.com/a/playlist.m3u8'
const FILE = 'https://cdn.example.com/a.mp4'

const videoObject = src =>
  `<script type="application/ld+json">{"@type":"VideoObject","contentUrl":"${src}"}</script>`

test('by default each rule answers its first candidate, playlist or not', async t => {
  const rules = mediaRules('video')
  t.is(
    await scrape(
      `<meta property="og:video:secure_url" content="${PLAYLIST}"><meta property="og:video" content="${FILE}">`,
      rules
    ),
    PLAYLIST
  )
  t.is(await scrape(videoObject(PLAYLIST) + videoObject(FILE), rules), PLAYLIST)
  t.is(
    await scrape(
      `<video><source src="${PLAYLIST}"><source src="${FILE}"></video>`,
      rules
    ),
    PLAYLIST
  )
})

test('by default a candidate that is not a video ends its rule', async t => {
  const html = `<meta property="og:video:secure_url" content="https://cdn.example.com/page.html"><meta property="og:video" content="${FILE}">`
  t.is(await scrape(html, mediaRules('video')), undefined)
})

test('by default JSON-LD keeps the value $jsonld picks over a nested one before it', async t => {
  const nested = `<script type="application/ld+json">{"@type":"Article","video":{"contentUrl":"${PLAYLIST}"}}</script>`
  const html = nested + videoObject(FILE)
  t.is(await scrape(html, mediaRules('video')), FILE)
  t.is(await scrape(html, mediaRules('video', { playlists: false })), FILE)
})

test('with playlists: false each rule answers its first file that is not a playlist', async t => {
  const rules = mediaRules('video', { playlists: false })
  for (const html of [
    `<meta property="og:video:secure_url" content="${PLAYLIST}"><meta property="og:video" content="${FILE}">`,
    `<meta property="og:video:secure_url" content="https://cdn.example.com/page.html"><meta property="og:video" content="${FILE}">`,
    videoObject(PLAYLIST) + videoObject(FILE),
    `<video><source src="${PLAYLIST}"><source src="${FILE}"></video>`,
    `<video src="${PLAYLIST}"></video><video src="${FILE}"></video>`
  ]) {
    t.is(await scrape(html, rules), FILE, html)
  }
})

test('with playlists: false a rule with only playlists answers nothing', async t => {
  const rules = mediaRules('video', { playlists: false })
  for (const html of [
    `<meta property="og:video" content="${PLAYLIST}">`,
    `<meta name="twitter:player:stream" content="${PLAYLIST}">`,
    videoObject(PLAYLIST),
    `<video src="${PLAYLIST}"></video>`,
    `<video><source src="${PLAYLIST}"></video>`,
    `<meta property="og:video" content="${PLAYLIST.toUpperCase()}?token=1">`
  ]) {
    t.is(await scrape(html, rules), undefined, html)
  }
})

test('a playlist is told by its path, not by its query', async t => {
  const file = `${FILE}?next=b.m3u8`
  const html = `<meta property="og:video" content="${file}">`
  t.is(await scrape(html, mediaRules('video', { playlists: false })), file)
})

for (const [format, manifest] of Object.entries({
  DASH: 'https://cdn.example.com/a/manifest.mpd',
  HDS: 'https://cdn.example.com/a/manifest.f4m'
})) {
  test(`with playlists: false a ${format} manifest let in by its type answers nothing`, async t => {
    const html = `<video><source src="${manifest}" type="video/mp4"></video>`
    t.is(await scrape(html, mediaRules('video')), manifest)
    t.is(
      await scrape(html, mediaRules('video', { playlists: false })),
      undefined
    )
  })
}

test('a playlist is told by an m3u8 type when its path has no media extension', async t => {
  const stream = 'https://cdn.example.com/hls/master'
  const html = `<video><source src="${stream}" type="video/m3u8"></video>`
  t.is(await scrape(html, mediaRules('video')), stream)
  t.is(await scrape(html, mediaRules('video', { playlists: false })), undefined)
})

test('a file is told by its media extension whatever its type says', async t => {
  const html = `<video><source src="${FILE}" type="video/m3u8"></video>`
  t.is(await scrape(html, mediaRules('video', { playlists: false })), FILE)
})

test('with playlists: false audio skips playlists too', async t => {
  const manifest = 'https://cdn.example.com/a/manifest.mpd'
  const file = 'https://cdn.example.com/a.mp3'
  const html = `<audio><source src="${manifest}" type="audio/mp3"><source src="${file}"></audio>`
  t.is(await scrape(html, mediaRules('audio')), manifest)
  t.is(await scrape(html, mediaRules('audio', { playlists: false })), file)
})

test('with playlists: false every og:video and twitter:player:stream tag is a candidate', async t => {
  for (const name of ['og:video', 'twitter:player:stream']) {
    const html = `<meta property="${name}" content="${PLAYLIST}"><meta property="${name}" content="${FILE}">`
    t.is(await scrape(html, mediaRules('video')), PLAYLIST, name)
    t.is(
      await scrape(html, mediaRules('video', { playlists: false })),
      FILE,
      name
    )
  }
})

test('by default an empty first og:video:secure_url falls through to og:video:url, not to a second og:video:secure_url', async t => {
  const html = `<meta property="og:video:secure_url" content=""><meta property="og:video:secure_url" content="${PLAYLIST}"><meta property="og:video:url" content="${FILE}">`
  t.is(await scrape(html, mediaRules('video')), FILE)
})

test('with playlists: false a nested JSON-LD contentUrl is read after a direct playlist on the same node', async t => {
  const html = `<script type="application/ld+json">{"@type":"VideoObject","contentUrl":"${PLAYLIST}","encoding":[{"@type":"MediaObject","contentUrl":"${FILE}"}]}</script>`
  t.is(await scrape(html, mediaRules('video')), PLAYLIST)
  t.is(await scrape(html, mediaRules('video', { playlists: false })), FILE)
})

test('with playlists: false JSON-LD keeps the value $jsonld picks first', async t => {
  const other = 'https://cdn.example.com/b.mp4'
  const nested = `<script type="application/ld+json">{"@type":"Article","video":{"contentUrl":"${other}"}}</script>`
  t.is(
    await scrape(
      nested + videoObject(FILE),
      mediaRules('video', { playlists: false })
    ),
    FILE
  )
})

test('a file is told by any media extension whatever its type says', async t => {
  for (const [kind, file, type] of [
    ['video', 'https://cdn.example.com/a.jpg', 'video/m3u8'],
    ['video', 'https://cdn.example.com/a.mp3', 'video/m3u8'],
    ['audio', 'https://cdn.example.com/a.mp3', 'audio/m3u8']
  ]) {
    const html = `<${kind}><source src="${file}" type="${type}"></${kind}>`
    t.is(await scrape(html, mediaRules(kind, { playlists: false })), file, file)
  }
})

test('a media name is a file only as a dotted suffix', async t => {
  const stream = 'https://cdn.example.com/hls/mp4'
  const html = `<video><source src="${stream}" type="video/m3u8"></video>`
  t.is(await scrape(html, mediaRules('video', { playlists: false })), undefined)
})

test('a manifest name is a playlist only as a dotted suffix', async t => {
  for (const file of [
    'https://cdn.example.com/video/mpd',
    'https://cdn.example.com/video/f4m',
    'https://cdn.example.com/video/m3u8',
    'https://cdn.example.com/a.mpd.mp4',
    'https://cdn.example.com/a.m3u8/index.mp4'
  ]) {
    const html = `<video><source src="${file}" type="video/mp4"></video>`
    t.is(await scrape(html, mediaRules('video', { playlists: false })), file)
  }
})

test('only playlists: false walks every JSON-LD value, and only past the first', async t => {
  const jsonldModule = require('../src/jsonld')
  const { $jsonldValues } = jsonldModule
  let walks = 0
  jsonldModule.$jsonldValues = prop => $ => {
    ++walks
    return $jsonldValues(prop)($)
  }
  delete require.cache[require.resolve('../src/media-rules')]
  const spied = require('../src/media-rules').mediaRules
  jsonldModule.$jsonldValues = $jsonldValues

  const walksOf = async (html, opts) => {
    walks = 0
    await scrape(html, [spied('video', opts)[2]])
    return walks
  }

  t.is(await walksOf(videoObject(PLAYLIST)), 0)
  t.is(await walksOf(videoObject(FILE), { playlists: false }), 0)
  t.is(await walksOf(videoObject(PLAYLIST), { playlists: false }), 1)
})

test('an unknown kind fails when the rules are built', t => {
  t.throws(() => mediaRules('image'), { instanceOf: TypeError })
})

test('createIframeBundle shares one iframe fetch across props', async t => {
  let calls = 0
  const bundle = createIframeBundle('metascraper-test', {
    image: [({ htmlDom: $ }) => $('video').attr('poster')],
    video: mediaRules('video')
  })({
    getIframe: async () => {
      calls += 1
      return cheerio.load('<video poster="/p.png" src="/v.mp4"></video>')
    }
  })

  t.is(bundle.pkgName, 'metascraper-test')
  t.deepEqual(Object.keys(bundle), ['image', 'video', 'pkgName'])

  const args = { htmlDom: cheerio.load('<iframe src="/frame">'), url }
  t.is(await findRule(bundle.image, args, 'image'), '/p.png')
  t.is(await findRule(bundle.video, args, 'video'), `${url}/v.mp4`)
  t.is(calls, 1)
})

const recordSelectors = html => {
  const $ = cheerio.load(html)
  const selectors = []
  const spy = (selector, ...rest) => {
    selectors.push(selector)
    return $(selector, ...rest)
  }
  return { $: spy, selectors }
}

test('the type meta is only read when its source meta exists', async t => {
  const page = recordSelectors('<p>no media</p>')
  await findRule(mediaRules('video'), { htmlDom: page.$, url }, 'video')
  const typeQueries = page.selectors.filter(selector =>
    /og:video:type|twitter:player:stream:content_type/.test(selector)
  )
  t.deepEqual(typeQueries, [])

  const withSource = recordSelectors('<meta property="og:video" content="/v">')
  await findRule(mediaRules('video'), { htmlDom: withSource.$, url }, 'video')
  t.true(
    withSource.selectors.some(selector => selector.includes('og:video:type'))
  )
})

test('a DOM node without a valid source does not hide a later one', async t => {
  for (const kind of ['audio', 'video']) {
    const ext = kind === 'audio' ? 'mp3' : 'mp4'
    const html = `<${kind} src="/a.txt"></${kind}><${kind} src="/b.${ext}"></${kind}>`
    t.is(await scrape(html, mediaRules(kind)), `${url}/b.${ext}`)
  }
})
