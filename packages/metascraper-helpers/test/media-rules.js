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

test('audio reads an mpeg or mp4 DOM subtype as mp3', async t => {
  for (const type of ['audio/mpeg', 'audio/mp4']) {
    const html = `<audio src="/stream" type="${type}"></audio>`
    t.is(await scrape(html, mediaRules('audio')), `${url}/stream`)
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

test('subtype aliases ignore inherited keys', async t => {
  const html = '<audio src="/stream" type="audio/constructor"></audio>'
  t.is(await scrape(html, mediaRules('audio')), undefined)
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
