'use strict'

const test = require('ava').default

const {
  audio,
  author,
  extension,
  getUrls,
  image,
  isUrl,
  url,
  video
} = require('../src')

const BUDGET_MS = 1000

const LONG = 100000

const NESTED_LABELS = 'a.com.'.repeat(17) + '-'

const LONG_WORD = 'a'.repeat(5000)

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
  }
]

for (const { name, fn, expected } of cases) {
  test.serial(name, t => {
    const { result, ms } = elapsed(fn)
    t.deepEqual(result, expected)
    t.true(ms < BUDGET_MS, `took ${ms.toFixed(0)}ms`)
  })
}
