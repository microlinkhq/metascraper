'use strict'

const test = require('ava').default

const upstreamSmartquotes = require('smartquotes').string

const smartquotes = require('../src/smartquotes')

const GENERATED_INPUTS = 200000

const MAX_TOKENS = 16

const SEED = 908

const createRandom = seed => () => {
  seed = (seed + 0x6d2b79f5) | 0
  let value = Math.imul(seed ^ (seed >>> 15), 1 | seed)
  value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value
  return ((value ^ (value >>> 14)) >>> 0) / 4294967296
}

const random = createRandom(SEED)

const pick = list => list[Math.floor(random() * list.length)]

const TOKENS = [
  "'",
  "'",
  "''",
  '"',
  '"',
  '\u2018',
  '\u2018',
  '\u2019',
  '\u2019',
  '\u201c',
  '\u201d',
  '12',
  '93',
  '1',
  'a',
  'Z',
  's',
  ' ',
  ' ',
  '-',
  '_',
  '.',
  '\u00e9'
]

const generateInput = () =>
  Array.from({ length: Math.floor(random() * (MAX_TOKENS + 1)) }, () =>
    pick(TOKENS)
  ).join('')

const NORMAL_INPUTS = [
  '',
  'Hello World',
  '"Hello," said the fox.',
  "It's a dog's life",
  "Don't 'quote' me",
  "The '90s were 'rad'",
  "Rock 'n' roll since '93",
  "'93 was a year",
  'He is 6\'2" tall',
  'Nested "double \'single\' quotes"',
  "the 'Fab Four's' songs",
  "'''triple''' and ''double''",
  '\u201calready curly\u201d and \u2018single\u2019',
  "Ain't no 'sunshine' when she's gone, '07 to '12",
  '\'12 \u201834 \u201956 \u201878\u2019 "9" \'a'
]

const inputs = [
  ...NORMAL_INPUTS,
  ...Array.from({ length: GENERATED_INPUTS }, generateInput)
]

const findMismatch = () => {
  for (const input of inputs) {
    const actual = smartquotes(input)
    const expected = upstreamSmartquotes(input)
    if (actual !== expected) return { input, actual, expected }
  }
}

test('produces the same output as smartquotes', t => {
  t.is(findMismatch(), undefined)
})

test('converts quotes to their typographic form', t => {
  t.is(
    smartquotes('"Hello," said the fox.'),
    '\u201cHello,\u201d said the fox.'
  )
  t.is(smartquotes("It's a dog's life"), 'It\u2019s a dog\u2019s life')
  t.is(
    smartquotes("Rock 'n' roll since '93"),
    'Rock \u2018n\u2019 roll since \u201993'
  )
  t.is(smartquotes('He is 6\'2" tall'), 'He is 6\u20322\u2033 tall')
})

test('an abbreviated year spans up to its last closing quote', t => {
  t.is(
    smartquotes('\u201812 \u2018a \u2018b\u2019'),
    '\u201912 \u2018a \u2018b\u2019'
  )
  t.is(smartquotes('\u201812 \u201834\u2019'), '\u201812 \u201834\u2019')
})
