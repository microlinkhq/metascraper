'use strict'

const { execFileSync } = require('child_process')
const path = require('path')

const test = require('ava').default

const URL_REGEX_PATH = path.resolve(__dirname, '../src/url-regex.js')

const GET_URLS_PATH = path.resolve(__dirname, '../src/get-urls.js')

const RE2_UNAVAILABLE = `const Module = require('module')
const load = Module._load
Module._load = function (request, ...args) {
  if (request === 're2') throw new Error('re2 unavailable')
  return load.call(this, request, ...args)
}`

const { METASCRAPER_RE2, ...envWithoutRe2 } = process.env

const inspect = (env, { preamble = '' } = {}) =>
  JSON.parse(
    execFileSync(
      process.execPath,
      [
        '-e',
        `${preamble}
        const { urlRegexForTest } = require(${JSON.stringify(URL_REGEX_PATH)})
        const { getUrls } = require(${JSON.stringify(GET_URLS_PATH)})
        console.log(JSON.stringify({
          engine: urlRegexForTest.constructor.name,
          accepts: urlRegexForTest.test('https://example.com/foo'),
          rejects: !urlRegexForTest.test('/foo'),
          matches: getUrls('see https://t.co/a or https://example.com and www.example.org')
        }))`
      ],
      { env: { ...envWithoutRe2, ...env } }
    )
  )

const EXPECTED = {
  accepts: true,
  rejects: true,
  matches: ['https://t.co/a', 'https://example.com', 'www.example.org']
}

test('uses RegExp when METASCRAPER_RE2 is unset', t => {
  t.deepEqual(inspect({}), { engine: 'RegExp', ...EXPECTED })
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

test('falls back to RegExp when METASCRAPER_RE2 is true but re2 cannot load', t => {
  t.deepEqual(
    inspect({ METASCRAPER_RE2: 'true' }, { preamble: RE2_UNAVAILABLE }),
    { engine: 'RegExp', ...EXPECTED }
  )
})
