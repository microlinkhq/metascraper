'use strict'

const tlds = require('tlds')
const test = require('ava').default

const {
  ADDRESS_REGEXES,
  couldStartIpv4,
  couldStartIpv6,
  getUrls,
  ignoreCaseCanonical,
  isHostChar,
  isLabelChar,
  memberRunEnd
} = require('../src/get-urls')
const { LABEL_CHAR, urlPattern } = require('../src/url-regex')

const CODE_UNITS = 0x10000

const FUZZ_INPUTS = 30000

const MAX_TOKENS = 14

const SEED = 906

const MAX_MAP_SIZE = 2 ** 24

const ADDRESS_START_ALPHABET = ['0', '9', 'a', 'F', 'g', '.', ':', 'ſ']

const MAX_ADDRESS_START_LENGTH = 6

const backtrackingUrlRegex = new RegExp(urlPattern({ parens: false }), 'ig')

const everyCodeUnit = Array.from({ length: CODE_UNITS }, (_, code) => code)

const ALL_CODE_UNITS = String.fromCharCode(...everyCodeUnit)

const escapeRegExp = char => char.replace(/[\\^$.*+?()[\]{}|/-]/g, '\\$&')

const createRandom = seed => () => {
  seed = (seed + 0x6d2b79f5) | 0
  let value = Math.imul(seed ^ (seed >>> 15), 1 | seed)
  value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value
  return ((value ^ (value >>> 14)) >>> 0) / 4294967296
}

const random = createRandom(SEED)

const pick = list => list[Math.floor(random() * list.length)]

const TOKENS = [
  'a',
  'Z',
  'f',
  '0',
  '1',
  '25',
  '255',
  '256',
  '1.',
  '255.',
  '10.0.0.',
  '0x',
  'w',
  'www',
  'www.',
  'WwW.',
  'l',
  'localhost',
  'LocalHost',
  '.',
  '..',
  '-',
  '--',
  '_',
  ':',
  '::',
  '://',
  '//',
  '/',
  'http',
  'HTTPS',
  'com',
  'co',
  'CO',
  'io',
  'рф',
  'РФ',
  'xn--p1ai',
  'ελ',
  'ΕΛ',
  'vermögensberater',
  'zz',
  '%',
  'eth0',
  'fe80',
  'db8',
  ':80',
  ':65535',
  '?',
  '#',
  '!',
  '"',
  "'",
  ')',
  '(',
  ' ',
  '\t',
  '\u00a0',
  '\u3000',
  '\u2028',
  '\ufeff',
  'ñ',
  '漢',
  '😀',
  '\ud800',
  'ſ',
  '\u212a',
  'ß',
  'İ',
  '@'
]

const fuzzInput = () =>
  Array.from({ length: 1 + Math.floor(random() * MAX_TOKENS) }, () =>
    pick(TOKENS)
  ).join('')

const matchingCodeUnits = (source, flags = '') =>
  new Set(
    Array.from(
      ALL_CODE_UNITS.matchAll(new RegExp(source, `g${flags}`)),
      match => match.index
    )
  )

const stringsOver = (alphabet, maxLength) => {
  const strings = ['']
  for (let index = 0; strings[index].length < maxLength; index++) {
    for (const char of alphabet) strings.push(strings[index] + char)
  }
  return strings
}

const ADDRESS_START_INPUTS = stringsOver(
  ADDRESS_START_ALPHABET,
  MAX_ADDRESS_START_LENGTH
)

const mismatchesWithStickyRegex = (guard, regex) => {
  const mismatches = []
  for (const input of ADDRESS_START_INPUTS) {
    for (let index = 0; index < input.length; index++) {
      regex.lastIndex = index
      if (guard(input, index) !== regex.test(input)) {
        mismatches.push([input, index])
      }
    }
  }
  return mismatches
}

test('couldStartIpv4 accepts exactly one to three digits and a dot', t => {
  t.deepEqual(mismatchesWithStickyRegex(couldStartIpv4, /[0-9]{1,3}\./y), [])
})

test('couldStartIpv6 accepts exactly up to four hex digits and a colon', t => {
  t.deepEqual(mismatchesWithStickyRegex(couldStartIpv6, /[0-9a-f]{0,4}:/iy), [])
})

test('memberRunEnd reuses a cached run only from inside it', t => {
  const input = 'ab.cd'
  const run = { start: 0, end: 0 }
  let reads = 0
  const isMember = code => {
    reads++
    return isHostChar(code)
  }
  t.is(memberRunEnd(input, run, 3, isMember), 5)
  t.is(memberRunEnd(input, run, 0, isMember), 2)
  const readsAfterScanning = reads
  t.is(memberRunEnd(input, run, 0, isMember), 2)
  t.is(memberRunEnd(input, run, 1, isMember), 2)
  t.is(reads, readsAfterScanning)
})

test('getUrls runs no address regex on text that cannot start an address', t => {
  const addressRegexesTried = []
  for (const regex of ADDRESS_REGEXES) {
    regex.test = input => {
      addressRegexesTried.push(regex.source)
      return RegExp.prototype.test.call(regex, input)
    }
  }
  try {
    t.deepEqual(
      getUrls('the quick brown fox jumps over 1234 sad cats and a bee'),
      []
    )
  } finally {
    for (const regex of ADDRESS_REGEXES) delete regex.test
  }
  t.deepEqual(addressRegexesTried, [])
})

test('isLabelChar accepts exactly the code units of the label class', t => {
  const expected = matchingCodeUnits(LABEL_CHAR, 'i')
  t.deepEqual(
    everyCodeUnit.filter(code => isLabelChar(code) !== expected.has(code)),
    []
  )
})

test('isHostChar accepts exactly label chars, hyphen and underscore', t => {
  const expected = matchingCodeUnits(`${LABEL_CHAR}|[-_]`, 'i')
  t.deepEqual(
    everyCodeUnit.filter(code => isHostChar(code) !== expected.has(code)),
    []
  )
})

test('ignoreCaseCanonical folds TLD chars like a case-insensitive RegExp', t => {
  const canonical = everyCodeUnit.map(ignoreCaseCanonical)
  const tldCodes = new Set(
    tlds.flatMap(tld => Array.from(tld, char => char.charCodeAt(0)))
  )
  const mismatches = []
  for (const tldCode of tldCodes) {
    const expected = matchingCodeUnits(
      escapeRegExp(String.fromCharCode(tldCode)),
      'i'
    )
    for (const code of everyCodeUnit) {
      if ((canonical[code] === canonical[tldCode]) !== expected.has(code)) {
        mismatches.push([tldCode, code])
      }
    }
  }
  t.deepEqual(mismatches, [])
})

test('getUrls finds the same URLs as the backtracking regex on fuzzed input', t => {
  for (let run = 0; run < FUZZ_INPUTS; run++) {
    const input = fuzzInput()
    const expected = input.match(backtrackingUrlRegex) ?? []
    const actual = getUrls(input)
    if (JSON.stringify(actual) !== JSON.stringify(expected)) {
      t.fail(
        `${JSON.stringify(input)}: got ${JSON.stringify(
          actual
        )}, expected ${JSON.stringify(expected)}`
      )
      return
    }
  }
  t.pass()
})

test('getUrls follows the regex priority between alternatives', t => {
  t.deepEqual(getUrls('localhost.com'), ['localhost'])
  t.deepEqual(getUrls('1.2.3.4.com'), ['1.2.3.4'])
  t.deepEqual(getUrls('1.2.3.256'), ['1.2.3.25'])
  t.deepEqual(getUrls('255.255.255.255'), ['255.255.255.255'])
  t.deepEqual(getUrls('www.localhost'), ['www.localhost'])
  t.deepEqual(getUrls('a.com.zz'), ['a.com'])
  t.deepEqual(getUrls('a.b_c.com'), ['b_c.com'])
  t.deepEqual(getUrls('example.comx'), ['example.com'])
  t.deepEqual(getUrls('a.b-.com'), [])
  t.deepEqual(getUrls('1http://x.com'), ['http://x.com'])
  t.deepEqual(getUrls('aaa://b.co/x.'), ['aaa://b.co/x'])
  t.deepEqual(getUrls('fe80::1%eth0/x'), ['fe80::1%eth0/x'])
  t.deepEqual(getUrls('EXAMPLE.РФ'), ['EXAMPLE.РФ'])
})

test('getUrls resolves more domain dots than a Map can hold', t => {
  const input = 'a. '.repeat(MAX_MAP_SIZE + 1) + 'example.com'
  t.deepEqual(getUrls(input), ['example.com'])
})
