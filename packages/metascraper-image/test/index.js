'use strict'

const { readFile } = require('fs/promises')
const { resolve } = require('path')
const test = require('ava').default

const metascraper = require('metascraper')([require('..')()])

const PIXEL_GIF =
  'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'

const PIXEL_PNG =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII='

const TWO_BY_TWO_GIF =
  'data:image/gif;base64,R0lGODlhAgACAIAAAP///wAAACH5BAAAAAAALAAAAAACAAIAAAICRF4AOw=='

const fixture = name => readFile(resolve(__dirname, 'fixtures', name), 'utf8')

const imageOf = async (html, url = 'https://example.com/post') =>
  (await metascraper({ html, url })).image

const page = body =>
  `<!DOCTYPE html><html><head></head><body>${body}</body></html>`

test('skip a script injected beacon that comes before the real image', async t => {
  const html = await fixture('smyk.html')
  const url =
    'https://www.smyk.com/ro/ro/blog/jocuri-de-sarbatori-cu-copiii-10-idei,14253.html'
  t.is(
    await imageOf(html, url),
    'https://img.smyk.com/ro/ro/filters:no_upscale()/https://bin.smyk.com/ro/ro/media/static/header/logo-sk-space.png'
  )
})

for (const beacon of [
  'https://fls-eu.amazon.ae/1/batch/1/OP/A2VIGQ35RCS4UG:704-2050514-4907732:B5XENX5SRWNFVB69672A$uedata=s:%2Frd%2Fuedata',
  'https://t.co/1/i/adsct?bci=4&eci=3&event=%7B%7D&p_id=Twitter',
  'https://www.facebook.com/tr?id=123&ev=PageView&noscript=1',
  'https://bat.bing.com/action/0?ti=123&Ver=2',
  'https://www.smyk.com/sbbi/?sbbpg=utMedia&vii=dh547ff8'
]) {
  test(`skip the beacon ${new URL(beacon).hostname}`, async t => {
    const html = page(
      `<img src="${beacon}"><img src="https://example.com/photo.jpg">`
    )
    t.is(await imageOf(html), 'https://example.com/photo.jpg')
  })
}

test('skip an img whose width and height are both 1', async t => {
  const html = page(
    '<img src="https://example.com/track.php?id=1" width="1" height="1"><img src="https://example.com/photo.jpg">'
  )
  t.is(await imageOf(html), 'https://example.com/photo.jpg')
})

test('keep an img with only one side of 1', async t => {
  const html = page(
    '<img src="https://example.com/rule.png" width="600" height="1">'
  )
  t.is(await imageOf(html), 'https://example.com/rule.png')
})

test('read data-lazy-src over a data gif placeholder', async t => {
  const html = await fixture('origen-normande.html')
  t.is(
    await imageOf(html, 'https://www.origen-normande.com/'),
    'https://www.origen-normande.com/wp-content/uploads/2026/11/1ere-de-couv-Catalogue-genetique-Origen-Normande-2026.jpg'
  )
})

test('read data-src over a data gif placeholder', async t => {
  const html = await fixture('eltemplodelasmilpuertas.html')
  t.is(
    await imageOf(html, 'https://www.eltemplodelasmilpuertas.com/numero114/'),
    'https://www.eltemplodelasmilpuertas.com/numero114/biblioteca/portadas/lil_81Xl2UaaCL.SL1500.jpg'
  )
})

test('read data-src over a blank.png placeholder', async t => {
  const html = page(
    '<img src="../../res/blank.png" width="340" height="260" data-src="thumbs/DSCF0203.jpg">'
  )
  t.is(
    await imageOf(
      html,
      'https://espagne.seville.af24.fr/alcazar/palais/index.html'
    ),
    'https://espagne.seville.af24.fr/alcazar/palais/thumbs/DSCF0203.jpg'
  )
})

test('read data-original over src', async t => {
  const html = page(
    '<img src="https://example.com/loading.svg" data-original="https://example.com/photo.jpg">'
  )
  t.is(await imageOf(html), 'https://example.com/photo.jpg')
})

test('skip a 1x1.gif even when it declares a large size', async t => {
  const html = await fixture('music-apple.html')
  const url =
    'https://music.apple.com/pl/album/grand-theft-auto-vi-the-album/6812476961'
  t.is(await imageOf(html, url), null)
})

for (const filename of [
  '1x1.gif',
  'blank.gif',
  'pixel.gif',
  'spacer.gif',
  'transparent.png',
  'Spacer.GIF'
]) {
  test(`skip the placeholder file ${filename}`, async t => {
    const html = page(
      `<img src="https://example.com/img/${filename}?v=2"><img src="https://example.com/photo.jpg">`
    )
    t.is(await imageOf(html), 'https://example.com/photo.jpg')
  })
}

test('keep a file that only contains a placeholder name', async t => {
  const html = page('<img src="https://example.com/img/pixel-art.png">')
  t.is(await imageOf(html), 'https://example.com/img/pixel-art.png')
})

test('skip a 1x1 data png', async t => {
  const html = page(
    `<img src="${PIXEL_PNG}"><img src="https://example.com/photo.jpg">`
  )
  t.is(await imageOf(html), 'https://example.com/photo.jpg')
})

test('keep a data gif larger than 1x1', async t => {
  const html = page(`<img src="${TWO_BY_TWO_GIF}">`)
  t.is(await imageOf(html), TWO_BY_TWO_GIF)
})

test('skip a data gif placeholder with nothing else on the page', async t => {
  t.is(await imageOf(page(`<img src="${PIXEL_GIF}">`)), null)
})

test('skip a preloader with opacity 0.01', async t => {
  const html = await fixture('pearltrees.html')
  t.is(
    await imageOf(html, 'https://www.pearltrees.com/julet/item844400411'),
    null
  )
})

for (const [name, attributes] of [
  ['opacity 0', 'style="opacity: 0"'],
  ['opacity 5%', 'style="opacity:5%"'],
  ['display none', 'style="width:10px; display: none"'],
  ['visibility hidden', 'style="visibility:hidden !important"'],
  ['the hidden attribute', 'hidden'],
  ['aria-hidden', 'aria-hidden="true"']
]) {
  test(`skip an img hidden by ${name}`, async t => {
    const html = page(
      `<img src="https://example.com/hidden.jpg" ${attributes}><img src="https://example.com/photo.jpg">`
    )
    t.is(await imageOf(html), 'https://example.com/photo.jpg')
  })
}

test('keep an img with opacity 0.5', async t => {
  const html = page(
    '<img src="https://example.com/photo.jpg" style="opacity: 0.5">'
  )
  t.is(await imageOf(html), 'https://example.com/photo.jpg')
})

test('skip a hidden img inside an article', async t => {
  const html = page(
    '<article><img src="https://example.com/hidden.jpg" style="display:none"><img src="https://example.com/article.jpg"></article><img src="https://example.com/other.jpg">'
  )
  t.is(await imageOf(html), 'https://example.com/article.jpg')
})

test('skip an og:image that is a placeholder pixel', async t => {
  const html = await fixture('simaitalia.html')
  t.is(
    await imageOf(html, 'https://www.simaitalia.org/en/'),
    'https://www.simaitalia.org/wp-content/uploads/2022/02/logo-sima-3.png'
  )
})

test('prefer src over srcset', async t => {
  const html = page(
    '<img src="https://example.com/photo.jpg" srcset="https://example.com/photo-320.jpg 320w, https://example.com/photo-640.jpg 640w">'
  )
  t.is(await imageOf(html), 'https://example.com/photo.jpg')
})

test('read the first srcset entry when src is a placeholder', async t => {
  const html = page(
    `<img src="${PIXEL_GIF}" srcset="https://example.com/a,b/photo-320.jpg 320w, https://example.com/photo-640.jpg 640w">`
  )
  t.is(await imageOf(html), 'https://example.com/a,b/photo-320.jpg')
})

test('read srcset when there is no src', async t => {
  const html = page(
    '<img srcset="https://example.com/photo.jpg, https://example.com/photo-2x.jpg 2x">'
  )
  t.is(await imageOf(html), 'https://example.com/photo.jpg')
})

test('ignore a data uri in a lazy attribute', async t => {
  const html = page(
    `<article><img data-src="${TWO_BY_TWO_GIF}"></article><img src="https://example.com/logo.png">`
  )
  t.is(await imageOf(html), 'https://example.com/logo.png')
})

test('return the first visible image of a normal page', async t => {
  const html = page(
    '<header><img src="/logo.png" alt="Example" width="120" height="40"></header><img src="/photo.jpg">'
  )
  t.is(await imageOf(html), 'https://example.com/logo.png')
})

test('prefer og:image over any img', async t => {
  const html =
    '<!DOCTYPE html><html><head><meta property="og:image" content="https://example.com/og.jpg"></head><body><img src="https://example.com/photo.jpg"></body></html>'
  t.is(await imageOf(html), 'https://example.com/og.jpg')
})
