'use strict'

const test = require('ava').default
const helpers = require('@metascraper/helpers')

const calls = []
const { image } = helpers
helpers.image = (value, opts) => {
  calls.push(value)
  return image(value, opts)
}

const metascraper = require('metascraper')([require('..')()])

const PIXEL_GIF =
  'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'

const page = body =>
  `<!DOCTYPE html><html><head></head><body>${body}</body></html>`

const callsFor = async body => {
  calls.length = 0
  const { image } = await metascraper({
    html: page(body),
    url: 'https://example.com/'
  })
  return { image, calls: [...calls] }
}

const REJECTED_BY_IMAGE_ONLY = `<img src="//${'a'.repeat(64)}">`

const REJECTED = [
  `<img src="${PIXEL_GIF}">`,
  '<img src="/blank.gif">',
  '<img src="">',
  '<img src=" ">',
  '<img src="//bat.bing.com/action/0?ti=1">',
  '<img src="https://www.smyk.com/sbbi/?sbbpg=utMedia">',
  '<img src="/v/clip.mp4">',
  `<img src="/${'a'.repeat(2049)}.jpg">`,
  '<img src="http://[::1">',
  `<img src="${PIXEL_GIF}" data-src="//t.co/1/i/adsct">`,
  `<img src="${PIXEL_GIF}" srcset="/spacer.gif 1x, //www.facebook.com/tr?id=1 2x">`
]

test.serial('never call image() for a rejected img candidate', async t => {
  const result = await callsFor(
    `<article id="content">${REJECTED.join('')}</article>${REJECTED.join(
      ''
    )}<img alt="author" src="/blank.gif">`
  )
  t.is(result.image, null)
  t.deepEqual(result.calls, [])
})

test.serial('call image() once for the img a rule returns', async t => {
  const result = await callsFor(
    `<article id="content">${REJECTED.join(
      ''
    )}<img src="/real.jpg"></article>${REJECTED.join('')}`
  )
  t.is(result.image, 'https://example.com/real.jpg')
  t.deepEqual(result.calls, ['/real.jpg'])
})

test.serial('decide each img once across the img rules', async t => {
  const result = await callsFor(
    '<article id="content"><img src="data:image/png;base64,"></article><img src="/real.jpg">'
  )
  t.is(result.image, 'https://example.com/real.jpg')
  t.deepEqual(result.calls, ['data:image/png;base64,', '/real.jpg'])
})

test.serial(
  'stop calling image() after 32 calls in one extraction',
  async t => {
    const result = await callsFor(
      `${REJECTED_BY_IMAGE_ONLY.repeat(40)}<img src="/real.jpg">`
    )
    t.is(result.image, null)
    t.is(result.calls.length, 32)
  }
)

test.serial('return the img that comes right at the 32nd call', async t => {
  const result = await callsFor(
    `${REJECTED_BY_IMAGE_ONLY.repeat(31)}<img src="/real.jpg">`
  )
  t.is(result.image, 'https://example.com/real.jpg')
  t.is(result.calls.length, 32)
})

test.serial('count image() calls across every img rule', async t => {
  const result = await callsFor(
    `<article>${REJECTED_BY_IMAGE_ONLY.repeat(
      20
    )}</article><div id="content">${REJECTED_BY_IMAGE_ONLY.repeat(
      20
    )}</div><img src="/real.jpg">`
  )
  t.is(result.image, null)
  t.is(result.calls.length, 32)
})

test.serial('give each extraction its own image() calls', async t => {
  const body = `${REJECTED_BY_IMAGE_ONLY.repeat(31)}<img src="/real.jpg">`
  await callsFor(body)
  const result = await callsFor(body)
  t.is(result.image, 'https://example.com/real.jpg')
  t.is(result.calls.length, 32)
})

const srcsetOf = (rejected, accepted) =>
  `<img src="${PIXEL_GIF}" srcset="${[
    ...Array(rejected).fill('/blank.gif 1x'),
    `${accepted} 2x`
  ].join(', ')}">`

test.serial('read the 32nd srcset candidate', async t => {
  const result = await callsFor(srcsetOf(31, '/real.jpg'))
  t.is(result.image, 'https://example.com/real.jpg')
})

test.serial('stop reading a srcset after 32 candidates', async t => {
  const result = await callsFor(srcsetOf(32, '/real.jpg'))
  t.is(result.image, null)
  t.deepEqual(result.calls, [])
})

test.serial('never call image() for an upper-case media extension', async t => {
  const result = await callsFor('<img src="/clip.MP4"><img src="/song.Mp3">')
  t.deepEqual(result.calls, [])
})

test.serial('decide an img again for another base url', async t => {
  const { load } = require(require.resolve('cheerio', {
    paths: [require.resolve('metascraper')]
  }))
  const htmlDom = load(page('<img src="photo.jpg">'))
  const first = await metascraper({ htmlDom, url: 'https://example.com/x/' })
  const second = await metascraper({ htmlDom, url: 'https://example.org/y/' })
  t.is(first.image, 'https://example.com/x/photo.jpg')
  t.is(second.image, 'https://example.org/y/photo.jpg')
})

for (const value of [
  ' s:',
  '\ts:',
  ' https://example.com/a.jpg ',
  '\n/a.jpg\n',
  ' x ',
  ' javascript:alert(1)'
]) {
  test.serial(
    `answer ${JSON.stringify(value)} as og:image the way image() does`,
    async t => {
      calls.length = 0
      const { image: actual } = await metascraper({
        html: `<html><head><meta property="og:image" content="${value}"></head><body></body></html>`,
        url: 'https://example.com/'
      })
      t.is(actual ?? undefined, image(value, { url: 'https://example.com/' }))
      t.deepEqual(calls, [value])
    }
  )
}

test.serial(
  'give each extraction of one parsed document its own image() calls',
  async t => {
    const { load } = require(require.resolve('cheerio', {
      paths: [require.resolve('metascraper')]
    }))
    const htmlDom = load(page(`${REJECTED_BY_IMAGE_ONLY}<img src="photo.jpg">`))
    const images = []
    for (let index = 0; index < 40; index++) {
      const { image } = await metascraper({
        htmlDom,
        url: `https://site${index}.com/`
      })
      images.push(image)
    }
    t.deepEqual(
      images,
      images.map((_, index) => `https://site${index}.com/photo.jpg`)
    )
  }
)

test.serial('never spend image() calls on hidden imgs', async t => {
  const hidden = `<img style="display:none" src="//${'a'.repeat(64)}">`
  const result = await callsFor(`${hidden.repeat(40)}<img src="/real.jpg">`)
  t.is(result.image, 'https://example.com/real.jpg')
  t.deepEqual(result.calls, ['/real.jpg'])
})

test.serial(
  'cap an img src with an upper-case data scheme like a url',
  async t => {
    const result = await callsFor(`<img src="Data://${'a'.repeat(3000)}">`)
    t.is(result.image, null)
    t.deepEqual(result.calls, [])
  }
)

test.serial(
  'drop a relative img that resolves past 2,048 characters',
  async t => {
    calls.length = 0
    const { image } = await metascraper({
      html: page('<img src="hero.jpg">'),
      url: `https://example.com/${'a'.repeat(2100)}/`
    })
    t.is(image, null)
    t.deepEqual(calls, [])
  }
)
