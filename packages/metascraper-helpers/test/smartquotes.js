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

// upstream doesn't open a quotation before a letter that isn't ASCII
const isDifferent = input => input.includes('"') && input.includes('\u00e9')

const findMismatch = () => {
  for (const input of inputs) {
    if (isDifferent(input)) continue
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

test('opens a quotation before any letter', t => {
  t.is(smartquotes('Das Buch "Über uns"'), 'Das Buch “Über uns”')
  t.is(smartquotes('"École 42" ouvre'), '“École 42” ouvre')
  t.is(smartquotes('Фильм "Москва" вышел'), 'Фильм “Москва” вышел')
  t.is(smartquotes('"¿Que pasa?" dijo'), '“¿Que pasa?” dijo')
  t.is(smartquotes('영화 "기생충"의 감독'), '영화 “기생충”의 감독')
})

test('pairs quotes in scripts without spaces between words', t => {
  t.is(smartquotes('他说"你好"然后走了'), '他说“你好”然后走了')
  t.is(smartquotes('"iPhone"和"新品"上市'), '“iPhone”和“新品”上市')
  t.is(smartquotes('映画"千と千尋"の曲'), '映画“千と千尋”の曲')
  t.is(smartquotes('เพลง"รัก"ใหม่'), 'เพลง“รัก”ใหม่')
})

test('does not open a quotation inside a word', t => {
  t.is(smartquotes('צה"ל וארה"ב'), 'צה”ל וארה”ב')
})

test('pairs quotes in every script without spaces between words', t => {
  t.is(smartquotes('ເພງ"ຮັກ"ໃໝ່'), 'ເພງ“ຮັກ”ໃໝ່')
  t.is(smartquotes('ចម្រៀង"ស្នេហ៍"ថ្មី'), 'ចម្រៀង“ស្នេហ៍”ថ្មី')
  t.is(smartquotes('သီချင်း"အချစ်"အသစ်'), 'သီချင်း“အချစ်”အသစ်')
  t.is(smartquotes('葛\u{e0100}"新"的'), '葛\u{e0100}“新”的')
})

test('opens a quotation between a word and a script without spaces', t => {
  t.is(smartquotes('发布iPhone"灵动岛"功能'), '发布iPhone“灵动岛”功能')
  t.is(smartquotes('支持5G"快充"功能'), '支持5G“快充”功能')
})

test('opens a closed quotation before any punctuation', t => {
  t.is(smartquotes('他说"...然后"和"新品"上市'), '他说“...然后”和“新品”上市')
  t.is(smartquotes('他说"——好"和"新品"上市'), '他说“——好”和“新品”上市')
  t.is(smartquotes('他说"！好"和"新品"上市'), '他说“！好”和“新品”上市')
  t.is(smartquotes('他说"-5度"和"新品"上市'), '他说“-5度”和“新品”上市')
  t.is(smartquotes('"...Não" disse'), '“...Não” disse')
})

test('does not turn a closing quote into an opening one', t => {
  t.is(smartquotes('iPhone 15"灵动岛"功能'), 'iPhone 15″灵动岛”功能')
  t.is(smartquotes('55"屏幕和"新品'), '55″屏幕和”新品')
  t.is(smartquotes('é fim."—disse'), 'é fim.”—disse')
  t.is(smartquotes('发布iPhone"Pro"版'), '发布iPhone”Pro”版')
  t.is(smartquotes('é fim.", disse "Rui"'), 'é fim.”, disse “Rui”')
  t.is(smartquotes('é (fim)") e "Rui"'), 'é (fim)”) e “Rui”')
  t.is(smartquotes('é fim." Depois "Rui"'), 'é fim.” Depois “Rui”')
})

test('opens a quotation left open at the end of the text', t => {
  t.is(smartquotes('55"屏幕和"新品"'), '55″屏幕和“新品”')
  t.is(smartquotes('é x"y "Über" 他说"旧'), 'é x”y “Über” 他说“旧')
  t.is(smartquotes('”他说"你好'), '”他说“你好')
  t.is(smartquotes('他说"你好'), '他说“你好')
  t.is(smartquotes('"iPhone"和"新品'), '“iPhone”和“新品')
})

test('keeps the closing quote of a German quotation', t => {
  t.is(smartquotes('„Wow!“🔥 "Über"'), '„Wow!“🔥 “Über”')
  t.is(smartquotes('„Ja!“(Bild) "Über"'), '„Ja!“(Bild) “Über”')
  t.is(smartquotes('„Wow!"🔥 "Über"'), '„Wow!”🔥 “Über”')
})

test('closes a curly quotation wherever it opens', t => {
  t.is(smartquotes('é x“Route 66" ici'), 'é x“Route 66” ici')
})

test('reads a quote after any kana as a quotation', t => {
  t.is(smartquotes('これは"本"です'), 'これは“本”です')
  t.is(smartquotes('カメラ"新"です'), 'カメラ“新”です')
  t.is(smartquotes('これは"Über"です'), 'これは“Über”です')
  t.is(smartquotes('カメラ"Über"です'), 'カメラ“Über”です')
  t.is(smartquotes('葛\u{e0100}"Über"的'), '葛\u{e0100}“Über”的')
})

test('reads the accent of a decomposed letter as part of the word', t => {
  t.is(smartquotes('cafe\u0301"新"的'), 'cafe\u0301“新”的')
  t.is(smartquotes('e\u0301 अभी"क"'), 'e\u0301 अभी”क”')
  t.is(smartquotes('é a_"b"'), 'é a_”b”')
})

test('opens an unfinished quotation before anything a quotation starts with', t => {
  for (const start of ['a', '١', '🔥', '(', '«', '¿', '¡', '#', '@', '…']) {
    t.is(smartquotes(`é "${start}a`), `é “${start}a`)
  }
})

test('leaves a closing quote alone before what only follows one', t => {
  const followers = [' ', ')', '»', '、', '。', '，', '；', '：']
  for (const follower of [...followers, ', ', '. ', '; ', ': ']) {
    t.is(smartquotes(`é fim."${follower}x "Rui"`), `é fim.”${follower}x “Rui”`)
  }
})

test('pairs the quotations that follow a skipped quote', t => {
  t.is(smartquotes('15"灵动岛"和"新品"'), '15″灵动岛”和“新品”')
  t.is(smartquotes('iPhone"Pro"版说"你好"'), 'iPhone”Pro”版说“你好”')
  t.is(smartquotes('15"好！"然后'), '15″好！”然后')
  t.is(smartquotes('צה"ל אמר "שלום'), 'צה”ל אמר “שלום')
  t.is(smartquotes('צה"ל ("שלום'), 'צה”ל (“שלום')
  t.is(smartquotes('צה"ל «"שלום'), 'צה”ל «“שלום')
  t.is(smartquotes('"ש'), '“ש')
})

test('opens before punctuation only a quotation that is closed', t => {
  t.is(smartquotes('é "...fim'), 'é ”...fim')
  t.is(smartquotes('é “a” "...fim" ok'), 'é “a” “...fim” ok')
  t.is(smartquotes('é " fim" ok'), 'é ” fim” ok')
})

test('keeps inches next to a quotation', t => {
  t.is(smartquotes('"Été" sur écran 24"'), '“Été” sur écran 24″')
})

test('pairs straight quotes with curly ones', t => {
  t.is(smartquotes('"Hello” and "World" café'), '“Hello” and “World” café')
  t.is(smartquotes('“你好"然后走了'), '“你好”然后走了')
  t.is(smartquotes('“Route 66" à Paris'), '“Route 66” à Paris')
  t.is(smartquotes('„Über uns“ und "Welt"'), '„Über uns“ und “Welt”')
})

test('opens a quotation before punctuation and symbols', t => {
  t.is(smartquotes('他说"《书》"和"新品"上市'), '他说“《书》”和“新品”上市')
  t.is(smartquotes('"(Não)" disse'), '“(Não)” disse')
  t.is(smartquotes('"#Été" ici'), '“#Été” ici')
  t.is(smartquotes('"🔥 Día" hoy'), '“🔥 Día” hoy')
})

test('an abbreviated year spans up to its last closing quote', t => {
  t.is(
    smartquotes('\u201812 \u2018a \u2018b\u2019'),
    '\u201912 \u2018a \u2018b\u2019'
  )
  t.is(smartquotes('\u201812 \u201834\u2019'), '\u201812 \u201834\u2019')
})
