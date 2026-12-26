'use strict'

const test = require('ava').default

const backtrackingUrlRegexForTest = require('url-regex-safe')({
  exact: true,
  parens: true,
  re2: false
})
const backtrackingUrlRegexForMatch = require('url-regex-safe')({ re2: false })
const regexFileExtension = require('file-extension')

const chrono = require('chrono-node')

const { date, getUrls, isUrl } = require('../src')
const { fileExtension } = require('../src/media')

const GENERATED_INPUTS = 20000

const SEED = 904

const createRandom = seed => () => {
  seed = (seed + 0x6d2b79f5) | 0
  let value = Math.imul(seed ^ (seed >>> 15), 1 | seed)
  value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value
  return ((value ^ (value >>> 14)) >>> 0) / 4294967296
}

const random = createRandom(SEED)

const pick = list => list[Math.floor(random() * list.length)]

const repeat = (min, max, fn) =>
  Array.from({ length: min + Math.floor(random() * (max - min + 1)) }, fn)

const BROKEN_PART_RATE = 0.05

const LITERAL_HOST_RATE = 0.1

const URL_SHAPED_RATE = 0.75

const MIN_ACCEPTED_RATE = 0.1

const MAX_ACCEPTED_RATE = 0.9

const part = ({ valid, broken }) =>
  random() < BROKEN_PART_RATE ? pick(broken) : pick(valid)

const PREFIXES = {
  valid: [
    '',
    'http://',
    'https://',
    'HTTPS://',
    '//',
    'www.',
    'WWW.',
    'ftp://'
  ],
  broken: [
    'mailto:',
    'javascript:',
    'a:',
    'user:pass@',
    'http://user@',
    'http:/'
  ]
}

const LABEL_CHARS = {
  valid: ['a', 'b', 'Z', '9', 'ñ', '漢'],
  broken: ['-', '_', '.', '😀', ' ']
}

const LABEL_SEPARATORS = {
  valid: ['', '', '', '-', '_', '--'],
  broken: ['.', '..', '-.', '@']
}

const TLDS = {
  valid: ['com', 'co', 'io', 'org', 'рф', 'xn--p1ai', 'museum', 'COM'],
  broken: ['', 'zz', 'c0m', 'com-']
}

const HOSTS = [
  'localhost',
  '127.0.0.1',
  '256.1.1.1',
  '1.2.3',
  '::1',
  '[::1]',
  'fe80::1%eth0',
  '2001:db8::8a2e:370:7334'
]

const PORTS = {
  valid: ['', '', ':80', ':8080', ':65535'],
  broken: [':1', ':123456', ':', ':a']
}

const PATHS = {
  valid: [
    '',
    '/',
    '//',
    '/a.jpg',
    '/a.JPG',
    '?q=1',
    '?q=a.mp4',
    '#x',
    '#t=0',
    '/(a)',
    '/😀',
    '/%20',
    '/a/b.MP4',
    '/a\\b.png',
    '/.hidden',
    '/a.tar.gz'
  ],
  broken: [
    '/a.',
    '/a?',
    '/a!',
    '/a b',
    '/a"b',
    "/a'b",
    '/a)b',
    '/a\u00a0',
    '/a\u3000b'
  ]
}

const SPECIAL_CHARS = [...'aZ09.-_/\\:@%?#&=+!()\'" \t\nñ漢\u00a0\u3000😀']

const generateLabel = () =>
  repeat(1, 4, () => part(LABEL_CHARS) + part(LABEL_SEPARATORS)).join('') +
  part(LABEL_CHARS)

const generateHost = () =>
  random() < LITERAL_HOST_RATE
    ? pick(HOSTS)
    : repeat(1, 4, generateLabel).join('.') + '.' + part(TLDS)

const generateUrl = () =>
  part(PREFIXES) + generateHost() + part(PORTS) + part(PATHS)

const generateNoise = () => repeat(0, 20, () => pick(SPECIAL_CHARS)).join('')

const NORMAL_INPUTS = [
  'https://example.com',
  'https://example.com/',
  'https://example.com/foo',
  'https://en.wikipedia.org/wiki/MBK_(Scooter_manufacturer)',
  'https://www.youtube.com/watch?v=hwMkbaS_M_c',
  'https://cdn.example.com/image.JPG?width=200#top',
  'https://example.com/video.mp4#t=0',
  'http://localhost:3000/path',
  'http://127.0.0.1:8080/',
  'http://[::1]/',
  'https://xn--80ak6aa92e.com/',
  'https://例え.テスト/',
  'https://bücher.de/katalog',
  'https://sub_domain.example.com/',
  'https://-bad.example.com/',
  'https://example.com./',
  'https://example.notatld/',
  'https://user:pass@example.com/',
  'ftp://example.com/file.txt',
  'mailto:hello@microlink.io',
  'data:image/png;base64,iVBORw0KGgo=',
  'javascript:alert(1)',
  '/relative/path.png',
  'relative.png',
  'example.com',
  'www.example.com',
  'www.example.com.',
  'https://t.co/4PQvCsVNsA',
  'Kiko Beats',
  'by Kiko Beats',
  '@kikobeats',
  'engineering ▲ @vercel; founder of https://t.co/4PQvCsVNsA https://t.co/fpiHwbEPBv',
  'see (https://example.com/path) and https://example.org/a.',
  'https://example.com/a.b.c/d',
  'https://example.com/a\\b.mp3',
  'file.tar.gz',
  'C:\\Users\\file.MP4',
  '.mp4',
  '.mp4?foo=bar#t=0',
  '',
  'a.com.'.repeat(4) + '-'
]

const inputs = [
  ...NORMAL_INPUTS,
  ...Array.from({ length: GENERATED_INPUTS }, () =>
    random() < URL_SHAPED_RATE ? generateUrl() : generateNoise()
  )
]

const findMismatch = compare => {
  for (const input of inputs) {
    const [actual, expected] = compare(input)
    if (JSON.stringify(actual) !== JSON.stringify(expected)) {
      return { input, actual, expected }
    }
  }
}

// isUrl allows an apostrophe after the host, url-regex-safe does not (#901),
// so compare against url-regex-safe with the apostrophe percent-encoded.
test('isUrl accepts the same strings as url-regex-safe', t => {
  t.is(
    findMismatch(input => [
      isUrl(input),
      backtrackingUrlRegexForTest.test(input.replaceAll("'", '%27'))
    ]),
    undefined
  )
})

test('isUrl accepts the generated URLs and rejects the noise', t => {
  const accepted = inputs.filter(input => isUrl(input)).length
  t.true(accepted > GENERATED_INPUTS * MIN_ACCEPTED_RATE)
  t.true(accepted < GENERATED_INPUTS * MAX_ACCEPTED_RATE)
})

test('getUrls finds the same URLs as url-regex-safe', t => {
  t.is(
    findMismatch(input => [
      getUrls(input),
      input.match(backtrackingUrlRegexForMatch) ?? []
    ]),
    undefined
  )
})

test('fileExtension returns the same as file-extension', t => {
  t.is(
    findMismatch(input => [fileExtension(input), regexFileExtension(input)]),
    undefined
  )
  t.is(
    findMismatch(input => [
      fileExtension(input, { preserveCase: true }),
      regexFileExtension(input, { preserveCase: true })
    ]),
    undefined
  )
})

test('fileExtension returns the same as file-extension for non-string input', t => {
  for (const input of [undefined, null, 0, 1.5, false, true, NaN, {}, []]) {
    t.is(fileExtension(input), regexFileExtension(input))
  }
})

const DATE_LINES = 300

const DATE_TOKEN_RATES = [0, 0.001, 0.02]

const DATE_TOKENS = [
  'Jun 20 2018',
  '2020-01-01',
  'March 3, 2021',
  '12/25/2018',
  'September 20th, 2018 AD through June 21 2019',
  'from Jun 1 to Jun 3 2016'
]

const PLAIN_FILLER_TOKENS = ['x', 'yy', 'the', 'AD', 'to']

const DATE_LIKE_FILLER_TOKENS = [
  ...PLAIN_FILLER_TOKENS,
  'Jun',
  '20',
  '2019',
  '12'
]

const TOKEN_SEPARATORS = [' ', ' ', ' ', '', ',', '-', '/', '(']

const generateLongLine = () => {
  const length = 4000 + Math.floor(random() * 12000)
  const dateTokenRate = pick(DATE_TOKEN_RATES)
  const fillerTokens = pick([PLAIN_FILLER_TOKENS, DATE_LIKE_FILLER_TOKENS])
  let line = 'x'
  while (line.length < length) {
    line += pick(TOKEN_SEPARATORS)
    line += random() < dateTokenRate ? pick(DATE_TOKENS) : pick(fillerTokens)
  }
  return line + ' x'
}

// a time without a date isn't a date for `date`
const hasDate = ({ start, end, text }) =>
  !start.isCertain('hour') ||
  /\bthis (?:morning|afternoon|evening)\b/i.test(text) ||
  ['day', 'weekday', 'month', 'year'].some(
    name => start.isCertain(name) || end?.isCertain(name)
  )

const wholeLineDate = line => {
  const parsed = chrono.parse(line).find(hasDate)
  return parsed ? parsed.start.date().toISOString() : undefined
}

test('date finds the same first date as chrono over the whole line', t => {
  const lines = Array.from({ length: DATE_LINES }, generateLongLine)
  const dates = lines.map(line => date(line))
  const mismatch = lines.find(
    (line, index) => dates[index] !== wholeLineDate(line)
  )
  t.is(mismatch, undefined)
  const found = dates.filter(Boolean).length
  t.true(found > 0 && found < DATE_LINES, `${found} lines had a date`)
})

const WINDOW = 2048

const OVERLAP = 256

const EDGE_SWEEP = 48

const WINDOW_EDGES = [
  WINDOW,
  2 * WINDOW,
  WINDOW + OVERLAP,
  2 * WINDOW + OVERLAP
]

const EDGE_PREFIX_SEPARATORS = ['', ' ', ',', '/', '1/']

const sweep = edge =>
  Array.from({ length: EDGE_SWEEP * 2 }, (_, step) => edge - EDGE_SWEEP + step)

const edgeLines = () =>
  WINDOW_EDGES.flatMap(sweep).flatMap(offset =>
    EDGE_PREFIX_SEPARATORS.flatMap(separator =>
      DATE_TOKENS.map(
        token => 'x'.repeat(offset) + separator + token + ' z'.repeat(WINDOW)
      )
    )
  )

test('date finds the same first date as chrono around the window edges', t => {
  const mismatch = edgeLines().find(line => date(line) !== wholeLineDate(line))
  t.is(mismatch, undefined)
})
