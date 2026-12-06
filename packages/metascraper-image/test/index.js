'use strict'

const { readFile } = require('fs/promises')
const { resolve } = require('path')
const test = require('ava').default

const metascraper = require('metascraper')([require('..')()])

const PIXEL_GIF =
  'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'

const PIXEL_PNG =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII='

const toDataUri = (format, bytes) =>
  `data:image/${format};base64,${bytes.toString('base64')}`

const gifOf = (width, height) => {
  const bytes = Buffer.from(PIXEL_GIF.split(',')[1], 'base64')
  bytes.writeUInt16LE(width, 6)
  bytes.writeUInt16LE(height, 8)
  return toDataUri('gif', bytes)
}

const pngOf = (width, height) => {
  const bytes = Buffer.from(PIXEL_PNG.split(',')[1], 'base64')
  bytes.writeUInt32BE(width, 16)
  bytes.writeUInt32BE(height, 20)
  return toDataUri('png', bytes)
}

const fixture = name => readFile(resolve(__dirname, 'fixtures', name), 'utf8')

const imageOf = async (html, url = 'https://example.com/post') =>
  (await metascraper({ html, url })).image

const page = body =>
  `<!DOCTYPE html><html><head></head><body>${body}</body></html>`

const withMeta = (property, content) =>
  `<!DOCTYPE html><html><head><meta property="${property}" content="${content}"></head><body><img src="https://example.com/photo.jpg"></body></html>`

const afterImg = src =>
  page(`<img src="${src}"><img src="https://example.com/photo.jpg">`)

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
  'https://www.facebook.com/tr/?id=123&ev=PageView',
  'https://bat.bing.com/action/0?ti=123&Ver=2',
  'https://www.smyk.com/sbbi/?sbbpg=utMedia&vii=dh547ff8'
]) {
  test(`skip the beacon ${beacon}`, async t => {
    t.is(await imageOf(afterImg(beacon)), 'https://example.com/photo.jpg')
  })
}

for (const image of [
  'https://www.facebook.com/tr/photo.jpg',
  'https://lookaside.facebook.com/tr/',
  'https://example.com/blog/sbbi/photo.jpg',
  'https://cdn.example.com/sbbi/?img=1',
  'https://notat.co/1/i/adsct',
  'https://example.com/?u=bat.bing.com/action/',
  'https://example.com/?u=fls-eu.amazon.com/1/batch/',
  'https://fls-.amazon.com/1/batch/a.jpg'
]) {
  test(`keep ${image}, which only looks like a beacon`, async t => {
    t.is(await imageOf(page(`<img src="${image}">`)), image)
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

test('read data-original behind an empty src', async t => {
  const html = page(
    '<img src="" data-original="https://example.com/photo.jpg">'
  )
  t.is(await imageOf(html), 'https://example.com/photo.jpg')
})

test('read data-src before data-lazy-src and data-original', async t => {
  const html = page(
    `<img src="${PIXEL_GIF}" data-original="https://example.com/original.jpg" data-lazy-src="https://example.com/lazy.jpg" data-src="https://example.com/src.jpg">`
  )
  t.is(await imageOf(html), 'https://example.com/src.jpg')
})

test('read data-lazy-src before data-original', async t => {
  const html = page(
    `<img src="${PIXEL_GIF}" data-original="https://example.com/original.jpg" data-lazy-src="https://example.com/lazy.jpg">`
  )
  t.is(await imageOf(html), 'https://example.com/lazy.jpg')
})

test('read the first data-srcset entry over a placeholder', async t => {
  const html = page(
    `<img src="${PIXEL_GIF}" data-srcset="https://example.com/photo.jpg 1x, https://example.com/photo-2x.jpg 2x">`
  )
  t.is(await imageOf(html), 'https://example.com/photo.jpg')
})

for (const lazy of ['#', 'true', '{{ image }}', '{"w":1}']) {
  test(`keep a real src next to data-src=${lazy}`, async t => {
    const html = page(
      `<img src="https://example.com/photo.jpg" data-src='${lazy}'>`
    )
    t.is(
      await imageOf(html, 'https://example.com/post/'),
      'https://example.com/photo.jpg'
    )
  })
}

test('keep a real src over a lazy thumbnail', async t => {
  const html = page(
    '<img src="https://example.com/photo-hd.jpg" data-src="https://example.com/thumb-50.jpg">'
  )
  t.is(await imageOf(html), 'https://example.com/photo-hd.jpg')
})

test('read data-src when src is a beacon', async t => {
  const html = page(
    '<img src="https://www.facebook.com/tr?id=1" data-src="https://example.com/photo.jpg">'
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
  'blank.png',
  'pixel.gif',
  'pixel.png',
  'spacer.gif',
  'transparent.png',
  'Spacer.GIF'
]) {
  test(`skip the img placeholder file ${filename}`, async t => {
    t.is(
      await imageOf(afterImg(`https://example.com/img/${filename}?v=2`)),
      'https://example.com/photo.jpg'
    )
  })
}

test('read the placeholder filename before the query', async t => {
  t.is(
    await imageOf(afterImg('https://example.com/img/pixel.png?r=/b/c.jpg')),
    'https://example.com/photo.jpg'
  )
})

test('keep a file that only contains a placeholder name', async t => {
  const html = page('<img src="https://example.com/img/pixel-art.png">')
  t.is(await imageOf(html), 'https://example.com/img/pixel-art.png')
})

test('skip a 1x1 data gif', async t => {
  t.is(await imageOf(afterImg(PIXEL_GIF)), 'https://example.com/photo.jpg')
})

test('skip a 1x1 data png', async t => {
  t.is(await imageOf(afterImg(PIXEL_PNG)), 'https://example.com/photo.jpg')
})

test('skip a 1x1 data gif with an uppercase format', async t => {
  t.is(
    await imageOf(afterImg(PIXEL_GIF.replace('image/gif', 'image/GIF'))),
    'https://example.com/photo.jpg'
  )
})

for (const [name, dataUri] of [
  ['gif 2x2', gifOf(2, 2)],
  ['gif 1x2', gifOf(1, 2)],
  ['gif 2x1', gifOf(2, 1)],
  ['png 1x2', pngOf(1, 2)],
  ['png 2x1', pngOf(2, 1)]
]) {
  test(`keep a data ${name}`, async t => {
    t.is(await imageOf(page(`<img src="${dataUri}">`)), dataUri)
  })
}

for (const truncated of [
  'data:image/gif;base64,R0lGODlh',
  'data:image/png;base64,iVBORw0KGgo='
]) {
  test(`keep a data uri too short to have a size: ${truncated}`, async t => {
    t.is(await imageOf(page(`<img src="${truncated}">`)), truncated)
  })
}

test('skip a data gif placeholder with nothing else on the page', async t => {
  t.is(await imageOf(page(`<img src="${PIXEL_GIF}">`)), null)
})

for (const [name, attributes] of [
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

test('keep an img that fades in from opacity 0', async t => {
  const html = page(
    '<article><img style="opacity:0;transition:opacity .3s" src="/hero.jpg"></article><img src="/footer-badge.png">'
  )
  t.is(await imageOf(html), 'https://example.com/hero.jpg')
})

test('keep a hidden img inside an article', async t => {
  const html = page(
    '<article><img src="https://example.com/hero.jpg" style="visibility:hidden"></article><img src="https://example.com/avatar.jpg">'
  )
  t.is(await imageOf(html), 'https://example.com/hero.jpg')
})

test('skip a lone hidden img', async t => {
  t.is(await imageOf(page('<img src="/hero.jpg" hidden>')), null)
})

test('keep a declared og:image named pixel.png', async t => {
  const html = await fixture('simaitalia.html')
  t.is(
    await imageOf(html, 'https://www.simaitalia.org/en/'),
    'https://www.simaitalia.org/wp-content/plugins/beaver-builder-lite-version/img/pixel.png'
  )
})

test('keep a declared og:image named transparent.png', async t => {
  t.is(
    await imageOf(
      withMeta('og:image', 'https://shop.example.com/img/transparent.png')
    ),
    'https://shop.example.com/img/transparent.png'
  )
})

test('skip a declared og:image that is a 1x1 data gif', async t => {
  t.is(
    await imageOf(withMeta('og:image', PIXEL_GIF)),
    'https://example.com/photo.jpg'
  )
})

test('skip a declared og:image that is a beacon', async t => {
  t.is(
    await imageOf(withMeta('og:image', 'https://www.facebook.com/tr?id=1')),
    'https://example.com/photo.jpg'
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

test('read srcset behind an empty src', async t => {
  const html = page(
    '<img src="" srcset="https://example.com/photo.jpg, https://example.com/photo-2x.jpg 2x">'
  )
  t.is(await imageOf(html), 'https://example.com/photo.jpg')
})

test('ignore a data uri in a lazy attribute', async t => {
  const html = page(
    `<article><img src="" data-src="${gifOf(
      2,
      2
    )}"></article><img src="https://example.com/logo.png">`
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
  t.is(
    await imageOf(withMeta('og:image', 'https://example.com/og.jpg')),
    'https://example.com/og.jpg'
  )
})

const EMPTY_SVG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1200' height='630'%3E%3C/svg%3E"

test('read data-src over an empty svg placeholder', async t => {
  const html = page(
    `<img src="${EMPTY_SVG}" data-src="https://example.com/photo.jpg">`
  )
  t.is(await imageOf(html), 'https://example.com/photo.jpg')
})

test('read srcset over an empty svg placeholder', async t => {
  const html = page(
    `<img src="${EMPTY_SVG}" srcset="https://example.com/hero-1200.jpg 1200w, https://example.com/hero-600.jpg 600w">`
  )
  t.is(await imageOf(html), 'https://example.com/hero-1200.jpg')
})

test('read data-src before srcset over a placeholder', async t => {
  const html = page(
    `<img src="${EMPTY_SVG}" data-src="https://example.com/lazy.jpg" srcset="https://example.com/hero-1200.jpg 1200w">`
  )
  t.is(await imageOf(html), 'https://example.com/lazy.jpg')
})

test('read the first data-lazy-srcset entry over a placeholder', async t => {
  const html = page(
    `<img src="${PIXEL_GIF}" data-lazy-srcset="https://example.com/photo.jpg 1x, https://example.com/photo-2x.jpg 2x">`
  )
  t.is(await imageOf(html), 'https://example.com/photo.jpg')
})

test('skip a data uri entry in srcset', async t => {
  const html = page(
    '<img src="" srcset="data:image/gif;base64,AAA 1x, https://example.com/real.jpg 2x">'
  )
  t.is(await imageOf(html), 'https://example.com/real.jpg')
})

for (const lazy of [
  '#',
  'true',
  'lazy',
  '{{ image }}',
  '{"w":1}',
  '/img/{{ id }}.jpg',
  '{"src":"/a.jpg"}'
]) {
  test(`skip data-src=${lazy} behind a placeholder`, async t => {
    const html = page(
      `<img src="${PIXEL_GIF}" data-src='${lazy}'><img src="https://example.com/photo.jpg">`
    )
    t.is(
      await imageOf(html, 'https://example.com/post/'),
      'https://example.com/photo.jpg'
    )
  })
}

for (const [lazy, expected] of [
  ['photo.jpg', 'https://example.com/post/photo.jpg'],
  ['thumbs/DSCF0203', 'https://example.com/post/thumbs/DSCF0203'],
  ['//cdn.example.com/photo', 'https://cdn.example.com/photo']
]) {
  test(`read data-src=${lazy} behind a placeholder`, async t => {
    const html = page(`<img src="${PIXEL_GIF}" data-src="${lazy}">`)
    t.is(await imageOf(html, 'https://example.com/post/'), expected)
  })
}

test('keep an aria-hidden img inside an article', async t => {
  const html = page(
    '<article><img aria-hidden="true" src="/hero.jpg"></article>'
  )
  t.is(await imageOf(html), 'https://example.com/hero.jpg')
})

test('skip a 1x1 data gif with an uppercase scheme', async t => {
  t.is(
    await imageOf(afterImg(PIXEL_GIF.replace('data:', 'DATA:'))),
    'https://example.com/photo.jpg'
  )
})

test('ignore a data uri with an uppercase scheme in a lazy attribute', async t => {
  const html = page(
    `<article><img src="" data-src="${gifOf(2, 2).replace(
      'data:',
      'DATA:'
    )}"></article><img src="https://example.com/logo.png">`
  )
  t.is(await imageOf(html), 'https://example.com/logo.png')
})

test('read the srcset url before descriptors with commas inside parentheses', async t => {
  const html = page(
    `<img src="${PIXEL_GIF}" srcset="data:image/gif;base64,AAA (a, /b.jpg) 1x, https://example.com/real.jpg 2x">`
  )
  t.is(await imageOf(html), 'https://example.com/real.jpg')
})

test('skip an img without src, as master does', async t => {
  const html = page('<img data-src="/icons/menu.svg"><img src="/hero.jpg">')
  t.is(await imageOf(html), 'https://example.com/hero.jpg')
})

test('skip an article img without src, as master does', async t => {
  const html = page(
    '<article><img class="lazyload" data-src="/logo.png"><img src="/hero.jpg"></article>'
  )
  t.is(await imageOf(html), 'https://example.com/hero.jpg')
})

test('read a lazy value with surrounding whitespace', async t => {
  const html = page(
    `<img src="${PIXEL_GIF}" data-src=" https://example.com/a.jpg ">`
  )
  t.is(await imageOf(html), 'https://example.com/a.jpg')
})

test('read data-src before srcset when src is not an image', async t => {
  const html = page(
    '<img src="https://example.com/clip.mp4" data-src="https://example.com/lazy.jpg" srcset="https://example.com/set.jpg 1x">'
  )
  t.is(await imageOf(html), 'https://example.com/lazy.jpg')
})

test('skip a lazy value whose extension is only a prefix', async t => {
  const html = page(
    `<img src="${PIXEL_GIF}" data-src="a.jpgx"><img src="https://example.com/photo.jpg">`
  )
  t.is(await imageOf(html), 'https://example.com/photo.jpg')
})

test('prefer the author img over an earlier img', async t => {
  const html = page(
    '<img src="https://example.com/logo.png"><img alt="Author photo" src="https://example.com/author.jpg">'
  )
  t.is(await imageOf(html), 'https://example.com/author.jpg')
})

test('keep a data png whose bytes are not a png', async t => {
  const notPng = toDataUri('png', Buffer.alloc(64))
  t.is(await imageOf(page(`<img src="${notPng}">`)), notPng)
})

test('keep a data gif whose bytes are not a gif', async t => {
  const notGif = toDataUri('gif', Buffer.alloc(64))
  t.is(await imageOf(page(`<img src="${notGif}">`)), notGif)
})

test('skip a 1x1 data gif with a line break in its payload', async t => {
  t.is(
    await imageOf(afterImg(PIXEL_GIF.replace('base64,', 'base64,\n'))),
    'https://example.com/photo.jpg'
  )
})

for (const srcset of ['undefined', 'null', '{{image}} 2x']) {
  test(`skip an img whose only source is srcset="${srcset}"`, async t => {
    const html = page(`<img srcset="${srcset}"><img src="/real.jpg">`)
    t.is(
      await imageOf(html, 'https://example.com/a/'),
      'https://example.com/real.jpg'
    )
  })

  test(`skip an article img whose only source is srcset="${srcset}"`, async t => {
    const html = page(
      `<article><img srcset="${srcset}"><img src="/hero.jpg"></article><img src="/real.jpg">`
    )
    t.is(
      await imageOf(html, 'https://example.com/a/'),
      'https://example.com/hero.jpg'
    )
  })

  test(`skip data-srcset="${srcset}" behind a placeholder`, async t => {
    const html = page(
      `<img src="${PIXEL_GIF}" data-srcset="${srcset}"><img src="/real.jpg">`
    )
    t.is(
      await imageOf(html, 'https://example.com/a/'),
      'https://example.com/real.jpg'
    )
  })
}

test('read a srcset without spaces after its commas as one url, as browsers do', async t => {
  const html = page(
    `<img src="${PIXEL_GIF}" srcset="/a.jpg,/b.jpg"><img src="/real.jpg">`
  )
  t.is(
    await imageOf(html, 'https://example.com/a/'),
    'https://example.com/a.jpg,/b.jpg'
  )
})

test('ignore an unbalanced parenthesis in srcset descriptors', async t => {
  const html = page(`<img src="${PIXEL_GIF}" srcset="data:x a), /b.jpg">`)
  t.is(await imageOf(html), 'https://example.com/b.jpg')
})

test('read the next srcset entry after one that ends in a comma', async t => {
  const html = page(`<img src="${PIXEL_GIF}" srcset="{{x}}, /b.jpg 2x">`)
  t.is(await imageOf(html), 'https://example.com/b.jpg')
})

test('read a srcset entry after a data url that ends in a comma', async t => {
  const html = page(`<img src="${PIXEL_GIF}" srcset="${PIXEL_GIF}, /b.jpg">`)
  t.is(await imageOf(html), 'https://example.com/b.jpg')
})

test('skip leading commas in srcset', async t => {
  const html = page(`<img src="${PIXEL_GIF}" srcset=", /a.jpg 1x">`)
  t.is(await imageOf(html), 'https://example.com/a.jpg')
})

for (const [width, height] of [
  ['1', '600'],
  ['600', '1'],
  ['1%', '1%'],
  ['1.%', '1.%'],
  ['.5', '.5'],
  ['', '1']
]) {
  test(`keep an img whose size is ${width} by ${height}`, async t => {
    const html = page(
      `<img src="https://example.com/a.jpg" width="${width}" height="${height}"><img src="https://example.com/photo.jpg">`
    )
    t.is(await imageOf(html), 'https://example.com/a.jpg')
  })
}

test('skip an img whose size is 1px by 0.5', async t => {
  const html = page(
    '<img src="https://example.com/a.jpg" width="1px" height=" 0.5 "><img src="https://example.com/photo.jpg">'
  )
  t.is(await imageOf(html), 'https://example.com/photo.jpg')
})

for (const style of [
  'xdisplay:none',
  'display:none-ish',
  'color:red;display:noneish'
]) {
  test(`keep an img styled ${style}`, async t => {
    const html = page(
      `<img src="https://example.com/a.jpg" style="${style}"><img src="https://example.com/photo.jpg">`
    )
    t.is(await imageOf(html), 'https://example.com/a.jpg')
  })
}

test('skip an img hidden after another declaration', async t => {
  const html = page(
    '<img src="https://example.com/a.jpg" style="color:red;display:none"><img src="https://example.com/photo.jpg">'
  )
  t.is(await imageOf(html), 'https://example.com/photo.jpg')
})

test('skip a 1x1 data gif with parameters before base64', async t => {
  const src = PIXEL_GIF.replace('image/gif;', 'image/gif;charset=utf-8;')
  t.is(await imageOf(afterImg(src)), 'https://example.com/photo.jpg')
})

test('keep a data gif whose signature is not GIF8', async t => {
  const bytes = Buffer.from(PIXEL_GIF.split(',')[1], 'base64')
  bytes[3] = 0x39
  const src = toDataUri('gif', bytes)
  t.is(await imageOf(page(`<img src="${src}">`)), src)
})

test('keep a declared og:image under an unrelated /sbbi/ path', async t => {
  const image = 'https://cdn.example.com/sbbi/?img=1'
  t.is(await imageOf(withMeta('og:image', image)), image)
})

test('skip leading commas glued to the first srcset url', async t => {
  const html = page(`<img src="${PIXEL_GIF}" srcset=",/a.jpg 1x">`)
  t.is(await imageOf(html), 'https://example.com/a.jpg')
})

for (const beacon of [
  '//www.facebook.com/tr?id=123&ev=PageView',
  '//t.co/1/i/adsct?bci=4'
]) {
  test(`skip the protocol-relative beacon ${beacon}`, async t => {
    t.is(await imageOf(afterImg(beacon)), 'https://example.com/photo.jpg')
  })
}

test('keep the first img of a page when it fades in from opacity 0', async t => {
  const html = page(
    '<img src="https://example.com/a.jpg" style="opacity:0"><img src="https://example.com/photo.jpg">'
  )
  t.is(await imageOf(html), 'https://example.com/a.jpg')
})

test('drop a srcset candidate whose descriptors are not valid', async t => {
  const html = page(
    '<img src="" srcset="/img/a b.jpg 1x, /good.jpg"><img src="/real.jpg">'
  )
  t.is(
    await imageOf(html, 'https://example.com/a/'),
    'https://example.com/good.jpg'
  )
})

for (const descriptors of [
  '1x 2x',
  '2h',
  '100w 2x',
  '0w',
  '-1x',
  '1e',
  '1X',
  '1.x',
  '.x',
  'x',
  '-x',
  '-.5x',
  '100w 2h 3h',
  '50h 100w 2x'
]) {
  test(`drop a srcset candidate with descriptors "${descriptors}"`, async t => {
    const html = page(
      `<img src="${PIXEL_GIF}" srcset="/a.jpg ${descriptors}, /b.jpg"><img src="/real.jpg">`
    )
    t.is(await imageOf(html), 'https://example.com/b.jpg')
  })
}

for (const descriptors of [
  '100w',
  '1.5x',
  '1e2x',
  '1E2x',
  '0x',
  '-0x',
  '0.5x',
  '.5x',
  '.5e1x',
  '2x',
  '100w 50h',
  ''
]) {
  test(`read a srcset candidate with descriptors "${descriptors}"`, async t => {
    const html = page(
      `<img src="${PIXEL_GIF}" srcset="/a.jpg ${descriptors}, /b.jpg">`
    )
    t.is(await imageOf(html), 'https://example.com/a.jpg')
  })
}

test('read a later srcset candidate when the first is a placeholder', async t => {
  const html = page(
    `<img src="${PIXEL_GIF}" srcset="/blank.gif 1x, /real.jpg 2x">`
  )
  t.is(await imageOf(html), 'https://example.com/real.jpg')
})

test('split srcset candidates on tabs and newlines', async t => {
  const html = page(`<img src="${PIXEL_GIF}" srcset="/a.jpg\t2x,\n/b.jpg\t3x">`)
  t.is(await imageOf(html), 'https://example.com/a.jpg')
})

test('skip a #content img without src, as master does', async t => {
  const html = page(
    '<div id="content"><img data-src="/lazy.jpg"><img src="/hero.jpg"></div>'
  )
  t.is(await imageOf(html), 'https://example.com/hero.jpg')
})

for (const image of [
  'https://facebook.com/tr?id=123&ev=PageView',
  'https://www.smyk.com/sbbi/?vii=dh547ff8&sbbpg=utMedia',
  'https://fls-na.amazon.com/1/batch/1/OP/uedata',
  'http://t.co/1/i/adsct?bci=4'
]) {
  test(`skip the beacon variant ${image}`, async t => {
    t.is(await imageOf(afterImg(image)), 'https://example.com/photo.jpg')
  })
}

for (const filename of [
  '1x1.gif',
  '1x1.png',
  'blank.gif',
  'blank.png',
  'pixel.gif',
  'pixel.png',
  'spacer.gif',
  'spacer.png',
  'transparent.gif',
  'transparent.png'
]) {
  test(`skip the placeholder file ${filename}`, async t => {
    t.is(
      await imageOf(afterImg(`https://example.com/img/${filename}`)),
      'https://example.com/photo.jpg'
    )
  })
}

test('read the placeholder filename before the hash', async t => {
  t.is(
    await imageOf(afterImg('https://example.com/img/blank.gif#x')),
    'https://example.com/photo.jpg'
  )
})

for (const extension of ['avif', 'gif', 'jpeg', 'jpg', 'png', 'svg', 'webp']) {
  test(`read a lazy file name with the ${extension} extension`, async t => {
    const html = page(`<img src="${PIXEL_GIF}" data-src="photo.${extension}">`)
    t.is(await imageOf(html), `https://example.com/photo.${extension}`)
  })
}

test('read a lazy file name with a query after its extension', async t => {
  const html = page(`<img src="${PIXEL_GIF}" data-src="photo.jpg?w=100">`)
  t.is(await imageOf(html), 'https://example.com/photo.jpg?w=100')
})

test('skip a lazy value with a space', async t => {
  const html = page(
    `<img src="${PIXEL_GIF}" data-src="/img/my photo.jpg"><img src="/real.jpg">`
  )
  t.is(await imageOf(html), 'https://example.com/real.jpg')
})

test('skip an img hidden by an uppercase style', async t => {
  const html = page(
    '<img src="https://example.com/a.jpg" style="DISPLAY:NONE"><img src="https://example.com/photo.jpg">'
  )
  t.is(await imageOf(html), 'https://example.com/photo.jpg')
})

test('read data-src behind an uppercase data src', async t => {
  const html = page(
    '<img src="DATA:image/svg+xml,%3Csvg%3E%3C/svg%3E" data-src="/lazy.jpg">'
  )
  t.is(await imageOf(html), 'https://example.com/lazy.jpg')
})

test('skip a 1x1 data gif with a 60-character charset', async t => {
  const src = PIXEL_GIF.replace(
    'image/gif;',
    `image/gif;charset=${'a'.repeat(60)};`
  )
  t.is(await imageOf(afterImg(src)), 'https://example.com/photo.jpg')
})

test('skip an img src longer than 8,192 characters', async t => {
  const src = `https://example.com/${'a'.repeat(8192)}.jpg`
  t.is(await imageOf(afterImg(src)), 'https://example.com/photo.jpg')
})

test('keep a declared og:image longer than 8,192 characters', async t => {
  const image = `https://example.com/${'a'.repeat(8192)}.jpg`
  t.is(await imageOf(withMeta('og:image', image)), image)
})

for (const src of [
  '/v/clip.MP4?w=1',
  '/a/song.mp3',
  '//cdn.example.com/a.webm#t'
]) {
  test(`skip the media file ${src}`, async t => {
    t.is(await imageOf(afterImg(src)), 'https://example.com/photo.jpg')
  })
}

test('keep an img on a host whose name ends like a media file', async t => {
  t.is(
    await imageOf(page('<img src="https://example.mp4">')),
    'https://example.mp4'
  )
})

test('keep an img with empty width and height attributes', async t => {
  const html = page(
    '<img src="https://example.com/a.jpg" width="" height=""><img src="https://example.com/photo.jpg">'
  )
  t.is(await imageOf(html), 'https://example.com/a.jpg')
})

test('skip an img whose src is blank', async t => {
  t.is(await imageOf(afterImg(' ')), 'https://example.com/photo.jpg')
})

const SIGNED_IMAGE_URL = `https://prod-files-secure.s3.us-west-2.amazonaws.com/abc/def/photo.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIA%2F20261205%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261205T000000Z&X-Amz-Expires=3600&X-Amz-Security-Token=${'IQoJb3JpZ2luX2VjE'.repeat(
  110
)}&X-Amz-Signature=abc&X-Amz-SignedHeaders=host`

test('read a signed article hero over an earlier header logo', async t => {
  const html = page(
    `<header><img src="/logo.png"></header><article><img src="${SIGNED_IMAGE_URL}"></article>`
  )
  t.true(SIGNED_IMAGE_URL.length > 2048)
  t.is(await imageOf(html), SIGNED_IMAGE_URL)
})

test('read a signed img that is the only img of the page', async t => {
  t.is(await imageOf(page(`<img src="${SIGNED_IMAGE_URL}">`)), SIGNED_IMAGE_URL)
})

test('read a next/image url that wraps a signed url', async t => {
  const src = `/_next/image?url=${encodeURIComponent(
    SIGNED_IMAGE_URL
  )}&w=3840&q=75`
  t.is(
    await imageOf(page(`<article><img src="${src}"></article>`)),
    `https://example.com${src}`
  )
})

const urlOfLength = length =>
  `https://example.com/${'a'.repeat(
    length - 'https://example.com/.jpg'.length
  )}.jpg`

test('keep an img src of exactly 8,192 characters', async t => {
  const src = urlOfLength(8192)
  t.is(await imageOf(afterImg(src)), src)
})

test('skip an img src of 8,193 characters', async t => {
  t.is(
    await imageOf(afterImg(urlOfLength(8193))),
    'https://example.com/photo.jpg'
  )
})

test('keep a data uri img src longer than 8,192 characters', async t => {
  const bytes = Buffer.concat([
    Buffer.from(pngOf(2, 2).split(',')[1], 'base64'),
    Buffer.alloc(9000)
  ])
  const src = toDataUri('png', bytes)
  t.is(await imageOf(page(`<img src="${src}">`)), src)
})

test('keep a hidden img under #content', async t => {
  const html = page(
    '<div id="content"><img src="/hero.jpg" style="display:none"></div><img src="/b.jpg">'
  )
  t.is(await imageOf(html), 'https://example.com/hero.jpg')
})

test('keep a hidden author img', async t => {
  const html = page('<img alt="Author" src="/me.jpg" hidden><img src="/b.jpg">')
  t.is(await imageOf(html), 'https://example.com/me.jpg')
})

test('read data-src before data-srcset', async t => {
  const html = page(
    `<img src="${PIXEL_GIF}" data-srcset="/set.jpg 1x" data-src="/lazy.jpg">`
  )
  t.is(await imageOf(html), 'https://example.com/lazy.jpg')
})

for (const image of [
  'https://t.co/1/i/photo.jpg',
  'https://bat.bing.com/p/photo.jpg'
]) {
  test(`keep ${image}, which shares a beacon host`, async t => {
    t.is(await imageOf(page(`<img src="${image}">`)), image)
  })
}

test('leave the parentheses state at the first closing parenthesis', async t => {
  const html = page(`<img src="${PIXEL_GIF}" srcset="/a.jpg ((x), /b.jpg 1x">`)
  t.is(await imageOf(html), 'https://example.com/b.jpg')
})

test('drop a srcset candidate with a 0h descriptor', async t => {
  const html = page(
    `<img src="${PIXEL_GIF}" srcset="/a.jpg 100w 0h, /b.jpg 100w">`
  )
  t.is(await imageOf(html), 'https://example.com/b.jpg')
})

test('split srcset descriptors on a form feed', async t => {
  const html = page(`<img src="${PIXEL_GIF}" srcset="/real.jpg&#12;2x">`)
  t.is(await imageOf(html), 'https://example.com/real.jpg')
})

test('read only the first author img, as master does', async t => {
  const html = page(
    '<img alt="Author photo" data-src="/author.jpg"><img src="/hero.jpg">'
  )
  t.is(await imageOf(html), 'https://example.com/hero.jpg')
})

test('skip a rejected first author img without reading the next one', async t => {
  const html = page(
    '<img src="/hero.jpg"><img alt="author" src="/blank.gif"><img alt="author" src="/me.jpg">'
  )
  t.is(await imageOf(html), 'https://example.com/hero.jpg')
})

test('skip a placeholder data uri src with leading spaces', async t => {
  const html = page(`<img src=" ${PIXEL_GIF}"><img src="/real.jpg">`)
  t.is(await imageOf(html), 'https://example.com/real.jpg')
})

test('skip a 1x1 data gif whose header is longer than 256 characters', async t => {
  const [header, payload] = PIXEL_GIF.split(',')
  const src = `${header.replace(
    ';base64',
    `;charset=${'a'.repeat(300)};base64`
  )},${payload}`
  t.is(await imageOf(afterImg(src)), 'https://example.com/photo.jpg')
})

test('read a lazy value before a data src with leading spaces', async t => {
  const html = page(`<img src=" ${pngOf(2, 2)}" data-src="/lazy.jpg">`)
  t.is(await imageOf(html), 'https://example.com/lazy.jpg')
})

test('skip an img whose width and height are 1 px with a space', async t => {
  const html = page(
    '<img width="1 px" height="1 px" src="/a.jpg"><img src="/b.jpg">'
  )
  t.is(await imageOf(html), 'https://example.com/b.jpg')
})

test('skip an img whose width and height are 1 PX in upper case', async t => {
  const html = page(
    '<img width="1PX" height="1PX" src="/a.jpg"><img src="/b.jpg">'
  )
  t.is(await imageOf(html), 'https://example.com/b.jpg')
})

test('skip the author rule when the first author img has no src', async t => {
  const html = page(
    '<img src="/hero.jpg"><img alt="author"><img alt="author" src="/me.jpg">'
  )
  t.is(await imageOf(html), 'https://example.com/hero.jpg')
})

test('skip a 0x0 data gif', async t => {
  t.is(await imageOf(afterImg(gifOf(0, 0))), 'https://example.com/photo.jpg')
})

test('skip an img hidden before another declaration', async t => {
  const html = page(
    '<img src="https://example.com/a.jpg" style="display:none;color:red"><img src="https://example.com/photo.jpg">'
  )
  t.is(await imageOf(html), 'https://example.com/photo.jpg')
})

for (const lazy of ['photo.jpg#zoom', 'PHOTO.JPG']) {
  test(`read the lazy file name ${lazy}`, async t => {
    const html = page(`<img src="${PIXEL_GIF}" data-src="${lazy}">`)
    t.is(await imageOf(html), `https://example.com/${lazy}`)
  })
}

for (const descriptors of ['1e-2x', '1e+2x']) {
  test(`read a srcset candidate with the signed exponent "${descriptors}"`, async t => {
    const html = page(
      `<img src="${PIXEL_GIF}" srcset="/a.jpg ${descriptors}, /b.jpg">`
    )
    t.is(await imageOf(html), 'https://example.com/a.jpg')
  })
}

for (const descriptors of [
  '1ex',
  '1e+x',
  '1ax',
  '0x10x',
  '1.5w',
  '100w 1.5h'
]) {
  test(`drop a srcset candidate with the malformed number "${descriptors}"`, async t => {
    const html = page(
      `<img src="${PIXEL_GIF}" srcset="/a.jpg ${descriptors}, /b.jpg">`
    )
    t.is(await imageOf(html), 'https://example.com/b.jpg')
  })
}

for (const [name, separator] of [
  ['a line feed', '&#10;'],
  ['a carriage return', '&#13;']
]) {
  test(`split srcset descriptors on ${name}`, async t => {
    const html = page(
      `<img src="${PIXEL_GIF}" srcset="/real.jpg${separator}2x">`
    )
    t.is(await imageOf(html), 'https://example.com/real.jpg')
  })
}

for (const beacon of [
  'http://fls-na.amazon.com/1/batch/1/OP/uedata',
  'http://www.facebook.com/tr?id=123&ev=PageView',
  'http://bat.bing.com/action/0?ti=123',
  'http://www.smyk.com/sbbi/?sbbpg=utMedia',
  'https://www.facebook.com/tr',
  'https://www.facebook.com/tr#id=123',
  'HTTPS://WWW.FACEBOOK.COM/tr?id=123'
]) {
  test(`skip the beacon spelled ${beacon}`, async t => {
    t.is(await imageOf(afterImg(beacon)), 'https://example.com/photo.jpg')
  })
}

test('keep a path that only matches a beacon in another case', async t => {
  const image = 'https://www.facebook.com/TR?id=123'
  t.is(await imageOf(page(`<img src="${image}">`)), image)
})

for (const [label, pixel] of [
  ['png', PIXEL_GIF],
  ['gif', PIXEL_PNG]
]) {
  test(`skip a 1x1 data uri labelled ${label} whose bytes are another format`, async t => {
    const src = `data:image/${label};base64,${pixel.split(',')[1]}`
    t.is(await imageOf(afterImg(src)), 'https://example.com/photo.jpg')
  })
}

for (const src of [
  'data:image/svg+xml,%3Csvg%3E%3C/svg%3E',
  `data:image/jpeg;base64,${Buffer.from([0xff, 0xd8, 0xff]).toString('base64')}`
]) {
  test(`keep the only img when it is the data uri ${src.slice(
    0,
    22
  )}`, async t => {
    t.is(await imageOf(page(`<img src="${src}">`)), src)
  })
}

test('skip a src whose scheme only looks like data: through a control character', async t => {
  t.is(
    await imageOf(afterImg('data&#x1A;/blank.gif')),
    'https://example.com/photo.jpg'
  )
})

test('skip an img whose file name is only a media extension, as image() does', async t => {
  t.is(
    await imageOf(afterImg('https://example.com/v/mp4')),
    'https://example.com/photo.jpg'
  )
})

test('read a data: that is not the scheme as part of the url', async t => {
  t.is(
    await imageOf(afterImg('/img/blank.gif?u=data:x')),
    'https://example.com/photo.jpg'
  )
})

for (const src of ['/v/clip.v1.mp4', '/a/song.final.mp3']) {
  test(`skip the media file ${src} with several dots`, async t => {
    t.is(await imageOf(afterImg(src)), 'https://example.com/photo.jpg')
  })
}

for (const style of [
  'display:none;display:block',
  'display:none;DISPLAY:inline',
  'visibility:hidden;visibility:visible',
  'display:none !important;display:block !important',
  'display:block;display:none;display:block',
  'display:none !importantx;display:block',
  'display:none important;display:block'
]) {
  test(`keep an img whose later declaration overrides ${style}`, async t => {
    const html = page(
      `<img src="https://example.com/a.jpg" style="${style}"><img src="https://example.com/photo.jpg">`
    )
    t.is(await imageOf(html), 'https://example.com/a.jpg')
  })
}

for (const style of [
  'display:block;display:none',
  'display:none!important;display:block',
  'display:none !IMPORTANT;display:block',
  'display:none ! important;display:block',
  'display:none !important;display:important',
  'display:none !  important  ;display:block',
  'visibility:hidden !important;visibility:visible',
  'visibility:collapse',
  'color;display:none',
  'display:none;display',
  '__proto__:x;display:none'
]) {
  test(`skip an img whose effective style is hidden in ${style}`, async t => {
    const html = page(
      `<img src="https://example.com/a.jpg" style="${style}"><img src="https://example.com/photo.jpg">`
    )
    t.is(await imageOf(html), 'https://example.com/photo.jpg')
  })
}

test('read a lazy file name for every image extension helpers accepts', async t => {
  const {
    imageExtensions,
    isAudioExtension,
    isVideoExtension
  } = require('@metascraper/helpers')
  const isMedia = extension =>
    isVideoExtension(`photo.${extension}`) ||
    isAudioExtension(`photo.${extension}`)
  const accepted = Object.keys(imageExtensions).filter(
    extension => !isMedia(extension)
  )
  t.true(accepted.length > 100)
  for (const extension of accepted) {
    const html = page(`<img src="${PIXEL_GIF}" data-src="photo.${extension}">`)
    t.is(
      await imageOf(html),
      `https://example.com/photo.${extension}`,
      extension
    )
  }
})

for (const lazy of ['photo', 'photo.txt', 'png', 'photo.html?x.jpg']) {
  test(`skip the lazy file name ${lazy}`, async t => {
    const html = page(
      `<img src="${PIXEL_GIF}" data-src="${lazy}"><img src="/real.jpg">`
    )
    t.is(await imageOf(html), 'https://example.com/real.jpg')
  })
}

test('read a lazy file name whose extension comes before a hash', async t => {
  const html = page(`<img src="${PIXEL_GIF}" data-src="photo.BMP#x">`)
  t.is(await imageOf(html), 'https://example.com/photo.BMP#x')
})

for (const beacon of [
  'https://u:p@fls-eu.amazon.ae/1/batch/1/OP/x',
  'https://u@t.co/1/i/adsct?bci=4',
  'https://u:p@www.facebook.com/tr?id=123',
  'https://u:p@bat.bing.com/action/0?ti=123',
  'https://u:p@www.smyk.com/sbbi/?sbbpg=utMedia'
]) {
  test(`skip the beacon ${beacon} with credentials`, async t => {
    t.is(await imageOf(afterImg(beacon)), 'https://example.com/photo.jpg')
  })
}

test('skip a declared og:image beacon with credentials', async t => {
  t.is(
    await imageOf(withMeta('og:image', 'https://u:p@bat.bing.com/action/0')),
    'https://example.com/photo.jpg'
  )
})

for (const [name, src] of [
  ['a leading no-break space', ' /a.jpg'],
  ['a trailing no-break space', '/a.jpg '],
  ['a leading byte-order mark', '﻿/a.jpg'],
  ['only a no-break space', ' '],
  ['8,192 no-break spaces', `${' '.repeat(8192)}/a.jpg`],
  ['a no-break space before a beacon', ' https://bat.bing.com/action/0']
]) {
  test(`skip an img src with ${name}`, async t => {
    t.is(await imageOf(afterImg(src)), 'https://example.com/photo.jpg')
  })
}

test('skip a declared og:image with a no-break space', async t => {
  t.is(
    await imageOf(withMeta('og:image', ' https://example.com/og.jpg')),
    'https://example.com/photo.jpg'
  )
})

for (const [name, src] of [
  ['spaces', '  /a.jpg  '],
  ['a tab and a newline', '\t/a.jpg\n'],
  ['a control character', '\u0001/a.jpg']
]) {
  test(`read an img src padded with ${name}`, async t => {
    t.is(await imageOf(afterImg(src)), 'https://example.com/a.jpg')
  })
}

for (const src of [
  'javascript:alert(1)',
  'JavaScript:alert(1)',
  'vbscript:x',
  'about:blank',
  'blob:https://example.com/a',
  'ftp://example.com/a.jpg',
  'mailto:a@example.com',
  'file:///a.jpg'
]) {
  test(`skip an img src with the scheme of ${src}`, async t => {
    t.is(await imageOf(afterImg(src)), 'https://example.com/photo.jpg')
  })

  test(`skip a declared og:image with the scheme of ${src}`, async t => {
    t.is(
      await imageOf(withMeta('og:image', src)),
      'https://example.com/photo.jpg'
    )
  })
}

for (const [src, expected] of [
  ['HTTP://example.com/a.jpg', 'http://example.com/a.jpg'],
  ['//cdn.example.com/a.jpg', 'https://cdn.example.com/a.jpg']
]) {
  test(`read an img src with the web scheme of ${src}`, async t => {
    t.is(await imageOf(afterImg(src)), expected)
  })
}

for (const src of [
  'data:text/html;base64,PHNjcmlwdD5hbGVydCgxKTwvc2NyaXB0Pg==',
  'data:application/javascript,alert(1)',
  'DATA:text/html,x',
  'data:,hello',
  'data:imagex/png,x',
  'data:text/plain;image/png,x',
  'data:image'
]) {
  test(`skip an img src with the non-image data uri ${src}`, async t => {
    t.is(await imageOf(afterImg(src)), 'https://example.com/photo.jpg')
  })

  test(`skip a declared og:image with the non-image data uri ${src}`, async t => {
    t.is(
      await imageOf(withMeta('og:image', src)),
      'https://example.com/photo.jpg'
    )
  })
}

for (const src of [
  'data:Image/SVG+XML,%3Csvg%3E%3C/svg%3E',
  'data:image/svg+xml;charset=utf-8,%3Csvg%3E%3C/svg%3E'
]) {
  test(`read an img src with the image data uri ${src}`, async t => {
    t.is(await imageOf(page(`<img src="${src}">`)), src)
  })
}

test('skip a 1x1 data gif whose base64 payload has percent escapes', async t => {
  const src = PIXEL_GIF.replace('base64,R', 'base64,%52')
  t.is(await imageOf(afterImg(src)), 'https://example.com/photo.jpg')
})

test('keep a 2x2 data gif whose base64 payload has percent escapes', async t => {
  const src = gifOf(2, 2).replace('base64,R', 'base64,%52')
  t.is(await imageOf(page(`<img src="${src}">`)), src)
})

test('skip a 1x1 data gif with a malformed percent escape after it', async t => {
  t.is(
    await imageOf(afterImg(`${PIXEL_GIF}%`)),
    'https://example.com/photo.jpg'
  )
})

for (const src of [
  'DATA:image/png',
  'data:image/,x',
  'data:image/;base64,eA=='
]) {
  test(`skip the image data uri without a subtype or data ${src}`, async t => {
    t.is(await imageOf(afterImg(src)), 'https://example.com/photo.jpg')
  })

  test(`skip a declared og:image ${src}`, async t => {
    t.is(
      await imageOf(withMeta('og:image', src)),
      'https://example.com/photo.jpg'
    )
  })
}

test('read an absolute og:image when the page url is not valid', async t => {
  const scraper = require('metascraper')([require('..')()], {
    validateUrl: false
  })
  const html =
    '<!DOCTYPE html><html><head><meta property="og:image" content="https://cdn.example.com/hero.jpg"></head><body></body></html>'
  const { image } = await scraper({ html, url: 'example.com' })
  t.is(image, 'https://cdn.example.com/hero.jpg')
})

test('skip a relative img when the page url is not valid', async t => {
  const scraper = require('metascraper')([require('..')()], {
    validateUrl: false
  })
  const { image } = await scraper({
    html: page('<img src="/hero.jpg">'),
    url: 'example.com'
  })
  t.is(image, null)
})

for (const src of [
  'https:blank.gif',
  'HTTPS:spacer.gif',
  'https:/v/clip.mp4'
]) {
  test(`resolve the same-scheme reference ${src} against the page url`, async t => {
    t.is(
      await imageOf(afterImg(src), 'https://example.com/x/'),
      'https://example.com/photo.jpg'
    )
  })
}

for (const attributes of [
  'width="1em" height="1em"',
  'width="1pt" height="1;"',
  'width="1." height="0"',
  'width=" 1 " height="\t0.5px"',
  'style="width:1px;height:1px"',
  'style="width:0;height:0"',
  'style="WIDTH:+1PX;height:1e0px"',
  'style="width:.5px;height:0.0"',
  'width="600" height="600" style="width:1px;height:1px"',
  'width="600" style="width:1px" height="1"',
  'width="1" height="1" style="width:-5px"',
  'width="1" height="1" style="width:1;height:1"',
  'width="1" height="1" style="width:1px !important;height:auto;height:0 ! important"',
  'style="max-width:1px;max-height:0"',
  'width="1" height="1" style="min-width:auto;min-height:AUTO"',
  'width="600" height="600" style="max-width:1px;max-height:1px"',
  'style="width:600px;height:600px;max-width:1px;max-height:1px;min-width:0"',
  'width="1" height="1" style="max-width:none;min-height:-5px"',
  'style="width:1px;width:-5px;height:1px;height:"',
  'style="width:1px;width:2;height:1px;height: !important"',
  'style="width:1px;height:1px;widthx"',
  'width="1" height="1" style="width:1e+px"',
  'width="1" height="1" style="height:1e-px"',
  'style="width:1px;height:1px;width:bogus"',
  'style="width:1px;height:1px;width:5bogus"',
  'style="width:1px;height:1px;width:1e"',
  'style="width:1px;height:1px;width:none"',
  'style="width:1px;height:1px;height:none"',
  'style="width:1px;height:1px;width:"',
  'style="max-width:1px;max-height:1px;max-width:auto"',
  'width="1" height="1" style="min-width:none"'
]) {
  test(`skip an img rendered at most 1 pixel by ${attributes}`, async t => {
    const html = page(
      `<img src="https://example.com/a.jpg" ${attributes}><img src="https://example.com/photo.jpg">`
    )
    t.is(await imageOf(html), 'https://example.com/photo.jpg')
  })
}

for (const attributes of [
  'width="1" height="1" style="width:auto"',
  'width="1" height="1" style="height:50%"',
  'width="1" height="1" style="width:1em"',
  'width="1" height="1" style="width:calc(100px)"',
  'width="1" height="1" style="width:2px"',
  'style="width:1px"',
  'style="width:1px;height:1e1px"',
  'width="600" height="1" style="width:-5px"',
  'width="600" height="600" style="width:1;height:1"',
  'width="1" height="1" style="width:2ex"',
  'width="1" height="1" style="height:auto"',
  'width="1" height="1" style="width:fit-content"',
  'width="1" height="1" style="width:-webkit-fill-available"',
  'width="1" height="1" style="width:inherit"',
  'width="1" height="1" style="width:1e1px"',
  'width="1" height="1" style="height:.5e1px"',
  'width="1" height="1" style="height:2E+0PX"',
  'width="1" height="1" style="width:10Q"',
  'style="max-width:1px;max-height:1px;max-width:none"',
  'style="max-width:1px"',
  'width="1" height="1" style="min-width:2px"',
  'width="1" height="1" style="min-height:1em"',
  'style="max-width:1px;max-height:1px;min-width:10px"'
]) {
  test(`keep an img not rendered at 1 pixel by ${attributes}`, async t => {
    const html = page(
      `<img src="https://example.com/a.jpg" ${attributes}><img src="https://example.com/photo.jpg">`
    )
    t.is(await imageOf(html), 'https://example.com/a.jpg')
  })
}

for (const attributes of [
  'style="display:/* fade */none"',
  'style="display:none/*;*/"',
  'style="display:none/* unterminated"',
  'style="display:\\6e one"',
  'style="dis\\play:none"',
  'style="visibility:hidd\\65 n"',
  'style="display:block;display:none"',
  'style="display:none !important;display:block"',
  'style="display:none;displayx"',
  'hidden style=""',
  'hidden style="color:red"',
  'hidden="until-found" style="display:block"',
  'hidden="UNTIL-FOUND" style="display:block"',
  'hidden style="display:"',
  'hidden style="display: !important"',
  'hidden style="display:blocks"',
  'hidden style="display:block blocks"',
  'style="display:none;display:"',
  'style="display:none;display:foo"',
  'style="visibility:hidden;visibility:foo"',
  'style="visibility:hidden;visibility:"',
  'style="visibility:hidden;visibility:-1"'
]) {
  test(`skip a lone img hidden by ${attributes}`, async t => {
    const html = page(
      `<img src="https://example.com/a.jpg" ${attributes}><img src="https://example.com/photo.jpg">`
    )
    t.is(await imageOf(html), 'https://example.com/photo.jpg')
  })
}

for (const attributes of [
  'hidden style="display:block"',
  'hidden style="DISPLAY:inline"',
  'hidden style="display:inline   flex"',
  'hidden style="display:var(--display)"',
  'hidden style="display:-webkit-box"',
  'hidden style="display:revert-layer"',
  'style="visibility:hidden;visibility:visible"',
  'style="visibility:hidden;visibility:var(--visibility)"',
  'style="visibility:hidden;visibility:UNSET"',
  'style="width:1px;height:1px;width:calc(1px - 5px)"',
  'style="display\\:none"',
  'style="color:red\\;display:none"',
  'style="/* display:none */"',
  'style="display:block !important;display:none"',
  'style="display:none\\110000"',
  'style="display:\\110000 none"'
]) {
  test(`keep an img shown by ${attributes}`, async t => {
    const html = page(
      `<img src="https://example.com/a.jpg" ${attributes}><img src="https://example.com/photo.jpg">`
    )
    t.is(await imageOf(html), 'https://example.com/a.jpg')
  })
}

const truncated = (dataUri, length) => {
  const [header, payload] = dataUri.split(',')
  const bytes = Buffer.from(payload, 'base64').subarray(0, length)
  return `${header},${bytes.toString('base64')}`
}

for (const [name, src] of [
  ['10-byte 1x1 data gif', truncated(PIXEL_GIF, 10)],
  ['24-byte 1x1 data png', truncated(PIXEL_PNG, 24)]
]) {
  test(`skip a ${name}`, async t => {
    t.is(await imageOf(afterImg(src)), 'https://example.com/photo.jpg')
  })
}

for (const [name, src] of [
  ['9-byte data gif', truncated(PIXEL_GIF, 9)],
  ['23-byte data png', truncated(PIXEL_PNG, 23)],
  [
    '2x2 data gif with an uppercase scheme',
    gifOf(2, 2).replace('data:', 'DATA:')
  ]
]) {
  test(`keep a ${name}`, async t => {
    t.is(await imageOf(afterImg(src)), src)
  })
}
