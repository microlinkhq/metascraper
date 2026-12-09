'use strict'

const test = require('ava').default

const {
  audio,
  author,
  date,
  description,
  extension,
  getUrls,
  image,
  isUrl,
  title,
  url,
  video
} = require('../src')

const BUDGET_MS = 1000

const LONG = 100000

const NESTED_LABELS = 'a.com.'.repeat(17) + '-'

const LONG_WORD = 'a'.repeat(5000)

const QUOTE_HEAVY_INPUTS = {
  'a closing quote after every word': n => '"a\''.repeat(n / 3),
  'an opening single quote after every word': n => "a 'b".repeat(n / 4),
  'unclosed double quotes': n => '-"a'.repeat(n / 3),
  'unclosed abbreviated years': n => " '12x".repeat(n / 5) + '\u20191'
}

const opts = { url: 'https://example.com/' }

const elapsed = fn => {
  const start = performance.now()
  const result = fn()
  return { result, ms: performance.now() - start }
}

const cases = [
  {
    name: 'extension of a long path segment',
    fn: () => extension('/' + 'a'.repeat(LONG) + '.jpg'),
    expected: 'jpg'
  },
  {
    name: 'extension of a long userinfo',
    fn: () => extension('http://' + '@'.repeat(LONG / 2) + 'example.com/'),
    expected: ''
  },
  {
    name: 'image with a long path segment',
    fn: () => image('/' + 'a'.repeat(LONG) + '.jpg', opts),
    expected: 'https://example.com/' + 'a'.repeat(LONG) + '.jpg'
  },
  {
    name: 'video with a long path segment',
    fn: () => video('/' + 'a'.repeat(LONG) + '.mp4', opts),
    expected: 'https://example.com/' + 'a'.repeat(LONG) + '.mp4'
  },
  {
    name: 'audio with a long path segment',
    fn: () => audio('/' + 'a'.repeat(LONG) + '.mp3', opts),
    expected: 'https://example.com/' + 'a'.repeat(LONG) + '.mp3'
  },
  {
    name: 'url with a long host',
    fn: () => url('http://' + 'a'.repeat(LONG) + '/sbbi', opts),
    expected: 'http://' + 'a'.repeat(LONG) + '/sbbi'
  },
  {
    name: 'image with a long host',
    fn: () => image('http://' + 'a'.repeat(LONG) + '/sbbi', opts),
    expected: 'http://' + 'a'.repeat(LONG) + '/sbbi'
  },
  {
    name: 'url with a long scheme',
    fn: () => url('a'.repeat(LONG) + ':x', opts),
    expected: 'a'.repeat(LONG) + ':x'
  },
  {
    name: 'isUrl of a long www host',
    fn: () => isUrl('www.' + 'a'.repeat(LONG)),
    expected: false
  },
  {
    name: 'url with nested host labels',
    fn: () => url(`http://${NESTED_LABELS}/`, opts),
    expected: `http://${NESTED_LABELS}/`
  },
  {
    name: 'author made of nested host labels',
    fn: () => author(NESTED_LABELS),
    expected: NESTED_LABELS
  },
  {
    name: 'getUrls of a long word',
    fn: () => getUrls(LONG_WORD),
    expected: []
  },
  {
    name: 'date of a long line of dates',
    fn: () => date('2020-01-01 '.repeat((LONG * 10) / 11)),
    expected: '2020-01-01T12:00:00.000Z'
  },
  {
    name: 'date after a long line of text',
    fn: () => date('x '.repeat(LONG * 5) + 'March 3, 2021'),
    expected: '2021-03-03T12:00:00.000Z'
  },
  {
    name: 'date of a long line without dates',
    fn: () => date('x '.repeat(LONG * 5)),
    expected: undefined
  },
  {
    name: 'description of leading whitespace',
    fn: () => description(' '.repeat(LONG)),
    expected: ''
  },
  {
    name: 'description of leading whitespace followed by text',
    fn: () => description(' '.repeat(LONG) + 'x'),
    expected: 'x'
  }
]

for (const { name, fn, expected } of cases) {
  test.serial(name, t => {
    const { result, ms } = elapsed(fn)
    t.deepEqual(result, expected)
    t.true(ms < BUDGET_MS, `took ${ms.toFixed(0)}ms`)
  })
}

const GROWTH = 4

const MAX_GROWTH_RATIO = 8

const RUNS = 5

const fastest = fn => {
  let best = Infinity
  for (let run = 0; run < RUNS; run++) best = Math.min(best, elapsed(fn).ms)
  return best
}

const scalingCases = [
  {
    name: 'extension of a path segment',
    size: 1000000,
    fn: n => extension('/' + 'a'.repeat(n) + '.jpg')
  },
  {
    name: 'url with a long host',
    size: 200000,
    fn: n => url('http://' + 'a'.repeat(n) + '/sbbi', opts)
  },
  {
    name: 'isUrl of nested host labels',
    size: 200000,
    fn: n => isUrl('a.com.'.repeat(n / 6) + '-')
  },
  {
    name: 'date of a long line of comma separated numbers',
    size: 50000,
    fn: n => date('12,'.repeat(n / 3))
  },
  {
    name: 'description of leading whitespace',
    size: 200000,
    fn: n => description(' '.repeat(n))
  },
  {
    name: 'description of leading whitespace followed by text',
    size: 200000,
    fn: n => description(' '.repeat(n) + 'x')
  },
  ...Object.entries(QUOTE_HEAVY_INPUTS).flatMap(([name, generate]) => [
    { name: `title of ${name}`, size: LONG, fn: n => title(generate(n)) },
    {
      name: `description of ${name}`,
      size: LONG,
      fn: n => description(generate(n))
    }
  ])
]

for (const { name, size, fn } of scalingCases) {
  test.serial(`${name} grows linearly`, t => {
    const small = fastest(() => fn(size))
    const large = fastest(() => fn(size * GROWTH))
    const ratio = large / small
    t.true(
      ratio < MAX_GROWTH_RATIO,
      `${GROWTH}x input took ${ratio.toFixed(1)}x time (${small.toFixed(
        1
      )}ms -> ${large.toFixed(1)}ms)`
    )
  })
}
