'use strict'

const test = require('ava').default

const metascraper = require('metascraper')([require('..')()])
const { isGuessedPlaceholderUrl } = require('../src/placeholder')
const { createImageValidator } = require('../src/validate')

const isGuessedImage = createImageValidator({
  isPlaceholderUrl: isGuessedPlaceholderUrl
})

const checkWithoutImage = value =>
  isGuessedImage(value, 'https://example.com/', () => undefined)

const MAX_ELAPSED_MS = 1000

const PIXEL_GIF =
  'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'

const page = body =>
  `<!DOCTYPE html><html><head></head><body>${body}</body></html>`

const blankList = Array(32).fill('/blank.gif').join(', ')

const imgWithEveryCandidate = `<img src=/blank.gif data-src=/blank.gif data-lazy-src=/blank.gif data-original=/blank.gif data-srcset="${blankList}" data-lazy-srcset="${blankList}" srcset="${blankList}">`

const elapsedOf = async run => {
  const start = performance.now()
  await run()
  return performance.now() - start
}

const GROWTH = 4

const MAX_GROWTH_RATIO = 8

const RUNS = 3

const medianOf = values =>
  [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)]

const medianElapsedOf = async run => {
  const elapsed = []
  for (let index = 0; index < RUNS; index++) elapsed.push(await elapsedOf(run))
  return medianOf(elapsed)
}

const EXAMPLE_URL = 'https://example.com/'

const extractionOf = input =>
  typeof input === 'string'
    ? () => metascraper({ html: input, url: EXAMPLE_URL })
    : () => metascraper(input)

const growthOf = async inputOfScale => {
  const base = await medianElapsedOf(extractionOf(inputOfScale(1)))
  const grown = await medianElapsedOf(extractionOf(inputOfScale(GROWTH)))
  return { base, grown, ratio: grown / base }
}

const extractionTimeOf = html => elapsedOf(extractionOf(html))

for (const [name, html] of [
  [
    '10k commas in srcset',
    page(`<img src="${PIXEL_GIF}" srcset="${','.repeat(10000)}">`)
  ],
  [
    '10k commas in data-srcset behind a placeholder',
    page(`<img src="${PIXEL_GIF}" data-srcset="${','.repeat(10000)}">`)
  ],
  [
    '50k spaces in srcset',
    page(`<img src="${PIXEL_GIF}" srcset="${' '.repeat(50000)}">`)
  ],
  [
    '2,000 imgs with 1,000 spaces of srcset',
    page(`<img src="${PIXEL_GIF}" srcset="${' '.repeat(1000)}">`.repeat(2000))
  ],
  [
    '50k spaces of srcset descriptors',
    page(`<img src="${PIXEL_GIF}" srcset="/a.jpg${' 1x'.repeat(25000)}">`)
  ],
  [
    'a width of 40k digits',
    page(`<img width="${'1'.repeat(40000)}x" height="1" src="/a.jpg">`)
  ],
  [
    'a width of 100k spaces',
    page(`<img width="1${' '.repeat(100000)}x" height="1" src="/a.jpg">`)
  ],
  [
    '20 imgs with 10k-digit sizes',
    page(
      `<img width="${'1'.repeat(10000)}x" height="${'1'.repeat(
        10000
      )}x" src="/blank.gif">`.repeat(20)
    )
  ],
  [
    'HIDDEN_STYLE: 100k spaces around display:none',
    page(
      `<img src="/a.jpg" style=";${' '.repeat(100000)}display:none${' '.repeat(
        100000
      )}x">`
    )
  ],
  [
    'HIDDEN_STYLE: 10k declarations without a terminator',
    page(
      `<img src="/a.jpg" style="${';display:none  !important  '.repeat(
        10000
      )}x">`
    )
  ],
  [
    'style: 100k backslashes',
    page(`<img src="/a.jpg" style="${'\\\\'.repeat(50000)}">`)
  ],
  [
    'style: 50k hex escapes',
    page(`<img src="/a.jpg" style="display:${'\\6e '.repeat(50000)}">`)
  ],
  [
    'style: 50k comment openers',
    page(`<img src="/a.jpg" style="${'/*'.repeat(50000)}">`)
  ],
  [
    'style: 50k empty comments',
    page(`<img src="/a.jpg" style="display:${'/**/'.repeat(50000)}none">`)
  ],
  [
    'style: 50k escaped semicolons',
    page(`<img src="/a.jpg" style="display:${'\\;'.repeat(50000)}">`)
  ],
  [
    'style: 50k escaped colons',
    page(`<img src="/a.jpg" style="${'\\:'.repeat(50000)}">`)
  ],
  [
    'style: a width of 100k letters',
    page(`<img src="/a.jpg" style="width:1${'p'.repeat(100000)}">`)
  ],
  [
    'style: a max-height of 40k digits',
    page(`<img src="/a.jpg" style="max-height:${'1'.repeat(40000)}px">`)
  ],
  [
    'TEMPLATE_OR_WHITESPACE and IMAGE_EXTENSION: a lazy value of 50k dots',
    page(`<img src="${PIXEL_GIF}" data-src="${'a.'.repeat(50000)}">`)
  ],
  [
    'IMAGE_EXTENSION: a lazy value of 20k ".jpg" without an end',
    page(`<img src="${PIXEL_GIF}" data-src="${'.jpg'.repeat(20000)}x">`)
  ]
]) {
  test.serial(`extract ${name} in linear time`, async t => {
    t.true((await extractionTimeOf(html)) < MAX_ELAPSED_MS)
  })
}

const srcsetOf = (count, candidate) =>
  Array(count).fill(`${candidate} 1x`).join(', ')

for (const [name, inputOfScale] of [
  ...[
    ['src', value => `<img src="${value}">`],
    ['data-src', value => `<img src="${PIXEL_GIF}" data-src="${value}">`],
    [
      'data-src without src',
      value => `<article id="content"><img data-src="${value}"></article>`
    ],
    ['srcset', value => `<img src="${PIXEL_GIF}" srcset="${value} 1x">`]
  ].flatMap(([attribute, imgOf]) =>
    [
      `//bat.bing.com/action/${'a'.repeat(2000)}.jpg`,
      `//t.co/1/i/adsct/${'a'.repeat(2000)}.jpg`,
      `//www.facebook.com/tr/?${'a'.repeat(2000)}.jpg`,
      `//cdn.example.com/${'a'.repeat(2000)}/blank.gif`
    ].map(beacon => [
      `1,000 protocol-relative ${beacon.slice(2, 14)} in ${attribute}`,
      scale => page(imgOf(beacon).repeat(1000 * scale))
    ])
  ),
  [
    '1 img with 1,000 protocol-relative beacons in srcset',
    scale =>
      page(
        `<img src="${PIXEL_GIF}" srcset="${srcsetOf(
          1000 * scale,
          `//t.co/1/i/adsct/${'a'.repeat(2000)}.jpg`
        )}">`
      )
  ],
  ...[
    ['no dot in a protocol-relative host', `//${'a'.repeat(2040)}`],
    ['an encoded .mp4 extension', `/${'a'.repeat(2030)}.mp%34`],
    ['an encoded dot before mp4', `/${'a'.repeat(2030)}%2Emp4`],
    ['a tab after .mp4', `/${'a'.repeat(2030)}.mp4%09`],
    ['three leading slashes', `///${'a'.repeat(2030)}.jpg`]
  ].flatMap(([name, value]) => [
    [
      `1,000 imgs with ${name}`,
      scale => page(`<img src="${value}">`.repeat(1000 * scale))
    ],
    [
      `1 srcset of 1,250 candidates with ${name}`,
      scale =>
        page(`<img src="/x.mp4" srcset="${srcsetOf(1250 * scale, value)}">`)
    ]
  ]),
  [
    '1,000 imgs with 2,000-character .mp4 names',
    scale => page(`<img src="/${'a'.repeat(2000)}.mp4">`.repeat(1000 * scale))
  ],
  [
    '500 imgs with 5,000-character .mp4 names',
    scale => page(`<img src="/${'a'.repeat(5000)}.mp4">`.repeat(500 * scale))
  ],
  ...[
    [1500, 100],
    [750, 4000]
  ].map(([imgs, length]) => [
    `${imgs} imgs of 100 candidates on a ${length}-character page url`,
    scale => ({
      html: page(imgWithEveryCandidate.repeat(imgs * scale)),
      url: `https://example.com/${'a'.repeat(length * scale)}`
    })
  ])
]) {
  test.serial(
    `extract ${name} in linear time, grown ${GROWTH} times`,
    async t => {
      const { base, grown, ratio } = await growthOf(inputOfScale)
      t.log(`${base.toFixed(1)} ms, then ${grown.toFixed(1)} ms`)
      t.true(ratio < MAX_GROWTH_RATIO)
    }
  )
}

for (const length of [4000, 8000, 16000]) {
  test.serial(
    `extract 40 relative media imgs on a ${length}-character page url in linear time`,
    async t => {
      const html = page(
        `${'<img src="x.mp%34">'.repeat(40)}<img src="/real.jpg">`
      )
      const url = `https://example.com/${'a'.repeat(length)}/`
      const elapsed = await elapsedOf(() => metascraper({ html, url }))
      t.true(elapsed < MAX_ELAPSED_MS)
    }
  )
}

test.serial(
  'extract 5,000 placeholder imgs on a 1,000,000-character page url in linear time',
  async t => {
    const html = page(
      `${'<img src=/blank.gif>'.repeat(5000)}<img src=/real.jpg>`
    )
    const url = `https://example.com/${'a'.repeat(1000000)}`
    t.true((await elapsedOf(() => metascraper({ html, url }))) < MAX_ELAPSED_MS)
  }
)

for (const [name, value] of [
  ['BEACON_URLS fls: a 100k host label', `https://fls-${'a'.repeat(100000)}`],
  [
    'BEACON_URLS fls: 50k domain labels',
    `https://fls-a.amazon.${'a.'.repeat(50000)}`
  ],
  ['BEACON_URLS t.co: 100k path', `https://t.co/1/i/${'a'.repeat(100000)}`],
  [
    'BEACON_URLS facebook: 100k slashes',
    `https://www.facebook.com/tr${'/'.repeat(100000)}`
  ],
  ['BEACON_URLS bing: 100k path', `https://bat.bing.com/${'a'.repeat(100000)}`],
  ['BEACON_URLS sbbi: a 100k host', `https://${'a'.repeat(100000)}/sbbi`],
  [
    'BEACON_URLS sbbi: 100k ampersands',
    `https://x.com/sbbi/?${'&'.repeat(100000)}`
  ],
  [
    'BEACON_URLS sbbi: 50k parameters',
    `https://x.com/sbbi/?${'a&'.repeat(50000)}`
  ],
  [
    'BASE64_IMAGE_HEADER: 100k parameters',
    `data:image/gif${';a'.repeat(50000)}`
  ],
  ['filename: 100k slashes', `/${'/'.repeat(100000)}blank.gif`]
]) {
  test.serial(`check ${name} in linear time`, async t => {
    const elapsed = await elapsedOf(() => checkWithoutImage(value))
    t.true(elapsed < MAX_ELAPSED_MS)
  })
}
