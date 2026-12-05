'use strict'

const { execFileSync } = require('child_process')
const path = require('path')

const test = require('ava').default

const URL_REGEX_PATH = path.resolve(__dirname, '../src/url-regex.js')

const inspect = env =>
  JSON.parse(
    execFileSync(
      process.execPath,
      [
        '-e',
        `const { urlRegexForTest, urlRegexForMatch } = require(${JSON.stringify(
          URL_REGEX_PATH
        )})
        console.log(JSON.stringify({
          engine: urlRegexForTest.constructor.name,
          accepts: urlRegexForTest.test('https://example.com/foo'),
          rejects: !urlRegexForTest.test('/foo'),
          matches: 'see https://t.co/a and www.example.org'.match(urlRegexForMatch)
        }))`
      ],
      { env: { ...process.env, ...env } }
    )
  )

const EXPECTED = {
  accepts: true,
  rejects: true,
  matches: ['https://t.co/a', 'www.example.org']
}

test('uses RegExp by default', t => {
  t.deepEqual(inspect({ METASCRAPER_RE2: '' }), {
    engine: 'RegExp',
    ...EXPECTED
  })
})

test('uses RegExp when METASCRAPER_RE2 is false', t => {
  t.deepEqual(inspect({ METASCRAPER_RE2: 'false' }), {
    engine: 'RegExp',
    ...EXPECTED
  })
})

test('uses re2 when METASCRAPER_RE2 is true', t => {
  t.deepEqual(inspect({ METASCRAPER_RE2: 'true' }), {
    engine: 'RE2',
    ...EXPECTED
  })
})
