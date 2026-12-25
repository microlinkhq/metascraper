'use strict'

const { readFile } = require('fs/promises')
const { resolve } = require('path')
const test = require('ava').default

const { createMetascraper } = require('../helpers/bundle')
const { getCase } = require('../helpers/cases')

const metascraper = createMetascraper()

const { url, input } = getCase('yandex')

test('yandex', async t => {
  const html = await readFile(resolve(__dirname, '..', input))
  const { date, logo, ...metadata } = await metascraper({ html, url })
  // "3 января, пятница 10:40" is read as 10:40 only
  t.is(date, null)
  t.true(logo === null || typeof logo === 'string')
  t.snapshot(metadata)
})
