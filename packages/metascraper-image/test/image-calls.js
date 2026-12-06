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

const callsFor = async (body, url = 'https://example.com/') => {
  calls.length = 0
  const { image } = await metascraper({ html: page(body), url })
  return { image, calls: [...calls] }
}

const loadHtml = html => {
  const { load } = require(require.resolve('cheerio', {
    paths: [require.resolve('metascraper')]
  }))
  return load(html)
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
  '<img src="/v/mp4">',
  `<img src="/${'a'.repeat(8193)}.jpg">`,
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

test.serial('resolve at most 64 img candidates in one extraction', async t => {
  const result = await callsFor(
    `${'<img src="/blank.gif">'.repeat(64)}<img src="/real.jpg">`
  )
  t.is(result.image, null)
  t.deepEqual(result.calls, [])
})

test.serial('return the img that is the 64th candidate', async t => {
  const result = await callsFor(
    `${'<img src="/blank.gif">'.repeat(63)}<img src="/real.jpg">`
  )
  t.is(result.image, 'https://example.com/real.jpg')
  t.deepEqual(result.calls, ['/real.jpg'])
})

test.serial('stop calling image() at the candidate budget', async t => {
  const result = await callsFor(
    `${REJECTED_BY_IMAGE_ONLY.repeat(70)}<img src="/real.jpg">`
  )
  t.is(result.image, null)
  t.is(result.calls.length, 64)
})

test.serial('count candidates across every img rule and attribute', async t => {
  const lazy = `<img src="/blank.gif" data-src="/spacer.gif" srcset="${Array(30)
    .fill('/pixel.gif 1x')
    .join(', ')}">`
  const result = await callsFor(
    `<article>${lazy}</article><div id="content">${lazy}<img aria-hidden="true" src="/real.jpg"></div>`
  )
  t.is(result.image, null)
  t.deepEqual(result.calls, [])
})

test.serial('give each extraction its own candidate budget', async t => {
  const body = `${'<img src="/blank.gif">'.repeat(63)}<img src="/real.jpg">`
  await callsFor(body)
  const result = await callsFor(body)
  t.is(result.image, 'https://example.com/real.jpg')
})

test.serial('never spend the budget on an author img without src', async t => {
  const result = await callsFor(
    `<img alt="author">${'<img src="/blank.gif">'.repeat(
      63
    )}<img src="/real.jpg">`
  )
  t.is(result.image, 'https://example.com/real.jpg')
})

test.serial('never call image() for an upper-case media extension', async t => {
  const result = await callsFor('<img src="/clip.MP4"><img src="/song.Mp3">')
  t.deepEqual(result.calls, [])
})

test.serial('decide an img again for another base url', async t => {
  const htmlDom = loadHtml(page('<img src="photo.jpg">'))
  const first = await metascraper({ htmlDom, url: 'https://example.com/x/' })
  const second = await metascraper({ htmlDom, url: 'https://example.org/y/' })
  t.is(first.image, 'https://example.com/x/photo.jpg')
  t.is(second.image, 'https://example.org/y/photo.jpg')
})

for (const [value, expectedCalls] of [
  [' https://example.com/a.jpg ', [' https://example.com/a.jpg ']],
  ['\n/a.jpg\n', ['\n/a.jpg\n']],
  [' x ', [' x ']],
  [' s:', []],
  ['\ts:', []],
  [' javascript:alert(1)', []]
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
      t.deepEqual(calls, expectedCalls)
    }
  )
}

test.serial(
  'give each extraction of one parsed document its own image() calls',
  async t => {
    const htmlDom = loadHtml(
      page(`${REJECTED_BY_IMAGE_ONLY}<img src="photo.jpg">`)
    )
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

test.serial('never spend the budget on hidden imgs', async t => {
  const hidden = `<img style="display:none" src="//${'a'.repeat(64)}">`
  const result = await callsFor(`${hidden.repeat(70)}<img src="/real.jpg">`)
  t.is(result.image, 'https://example.com/real.jpg')
  t.deepEqual(result.calls, ['/real.jpg'])
})

const LONG_PNG_PAYLOAD = `${Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=',
  'base64'
).toString('base64')}${'A'.repeat(9000)}`

test.serial(
  'cap an img src with an upper-case data scheme like a url',
  async t => {
    const src = `Data:image/png;base64,${LONG_PNG_PAYLOAD}`
    const result = await callsFor(`<img src="${src}">`)
    t.is(result.image, null)
    t.deepEqual(result.calls, [])
  }
)

test.serial('keep a long img src with a lower-case data scheme', async t => {
  const src = `data:image/png;base64,${LONG_PNG_PAYLOAD}`
  const result = await callsFor(`<img src="${src}">`)
  t.is(result.image, src)
  t.deepEqual(result.calls, [src])
})

test.serial(
  'drop a relative img that resolves past 8,192 characters',
  async t => {
    calls.length = 0
    const { image } = await metascraper({
      html: page('<img src="hero.jpg">'),
      url: `https://example.com/${'a'.repeat(8200)}/`
    })
    t.is(image, null)
    t.deepEqual(calls, [])
  }
)

test.serial(
  'skip the 65th candidate inside the img that spends the budget',
  async t => {
    const result = await callsFor(
      `${'<img src="/blank.gif">'.repeat(
        63
      )}<img src="/blank.gif" data-src="/real.jpg">`
    )
    t.is(result.image, null)
  }
)

test.serial('stop walking imgs once the budget is spent', async t => {
  const $ = loadHtml(page('<img src="/blank.gif">'.repeat(10000)))
  let lookups = 0
  const htmlDom = Object.assign((...args) => {
    lookups++
    return $(...args)
  }, $)
  const { image } = await metascraper({ htmlDom, url: 'https://example.com/' })
  t.is(image, null)
  t.true(lookups < 1000)
})

for (const [name, body, expected] of [
  [
    'a spent budget',
    `${'<img src=/blank.gif>'.repeat(64)}<img src=/real.jpg>`,
    null
  ],
  [
    'the 64th candidate',
    `${'<img src=/blank.gif>'.repeat(63)}<img src=/real.jpg>`,
    'https://example.com/real.jpg'
  ],
  [
    'rejections an earlier rule made',
    `<article>${'<img src=/blank.gif>'.repeat(
      40
    )}</article><img src=/real.jpg>`,
    'https://example.com/real.jpg'
  ]
]) {
  test.serial(
    `answer the same parsed document and url the same way every time, with ${name}`,
    async t => {
      const htmlDom = loadHtml(page(body))
      const images = []
      for (let run = 0; run < 3; run++) {
        const { image } = await metascraper({
          htmlDom,
          url: 'https://example.com/'
        })
        images.push(image)
      }
      t.deepEqual(images, [expected, expected, expected])
    }
  )
}

for (const rejected of [63, 64, 200]) {
  test.serial(
    `return the last-resort img after ${rejected} article imgs that image() rejects`,
    async t => {
      const result = await callsFor(
        `<header><img src="/res/logo.png"></header><article>${REJECTED_BY_IMAGE_ONLY.repeat(
          rejected
        )}</article>`
      )
      t.is(result.image, 'https://example.com/res/logo.png')
    }
  )
}

test.serial(
  'return the first article img whose path has an apostrophe',
  async t => {
    const result = await callsFor(
      '<header><img src="/res/logo.png"></header><article><img src="/photos/l\'alcazar/thumbs/DSCF0.jpg"></article>',
      'https://espagne.seville.af24.fr/alcazar/index.html'
    )
    t.is(
      result.image,
      "https://espagne.seville.af24.fr/photos/l'alcazar/thumbs/DSCF0.jpg"
    )
  }
)

test.serial(
  'give the last-resort rule 8 candidates once the earlier rules spent the budget',
  async t => {
    const result = await callsFor(
      `<article>${REJECTED_BY_IMAGE_ONLY.repeat(
        64
      )}</article>${REJECTED_BY_IMAGE_ONLY.repeat(20)}<img src="/real.jpg">`
    )
    t.is(result.image, null)
    t.is(result.calls.length, 72)
  }
)

test.serial(
  'return the last-resort img that is the 8th candidate after a spent budget',
  async t => {
    const result = await callsFor(
      `<article>${REJECTED_BY_IMAGE_ONLY.repeat(
        64
      )}</article>${REJECTED_BY_IMAGE_ONLY.repeat(7)}<img src="/real.jpg">`
    )
    t.is(result.image, 'https://example.com/real.jpg')
    t.is(result.calls.length, 72)
  }
)

test.serial(
  'skip imgs an earlier rule rejected without spending the budget again',
  async t => {
    const result = await callsFor(
      `<article>${REJECTED_BY_IMAGE_ONLY.repeat(
        60
      )}</article><img src="/real.jpg">`
    )
    t.is(result.image, 'https://example.com/real.jpg')
    t.is(result.calls.length, 61)
  }
)

test.serial(
  'decide again in the last-resort rule an img the budget cut short',
  async t => {
    const result = await callsFor(
      `<article>${'<img src="/blank.gif">'.repeat(
        63
      )}<img src="/blank.gif" data-src="/real.jpg"></article>`
    )
    t.is(result.image, 'https://example.com/real.jpg')
    t.deepEqual(result.calls, ['/real.jpg'])
  }
)

test.serial(
  'keep the last-resort reserve out of the #content rule',
  async t => {
    const result = await callsFor(
      `<article>${REJECTED_BY_IMAGE_ONLY.repeat(
        64
      )}</article><div id="content"><img aria-hidden="true" src="/real.jpg"></div>`
    )
    t.is(result.image, null)
    t.is(result.calls.length, 64)
  }
)

const srcsetOfBlanks = count =>
  Array.from({ length: count }, (_, index) => `/blank.gif?${index}`).join(', ')

for (const [position, expected] of [
  [65, 'https://example.com/real.jpg'],
  [72, 'https://example.com/real.jpg'],
  [73, null]
]) {
  test.serial(
    `resume a cut short img at its next candidate, finding candidate ${position}`,
    async t => {
      const srcset = `${srcsetOfBlanks(position - 2)}, /real.jpg`
      const result = await callsFor(
        `<article><img src="/blank.gif" srcset="${srcset}"></article>`
      )
      t.is(result.image, expected)
      t.deepEqual(result.calls, expected ? ['/real.jpg'] : [])
    }
  )
}
