'use strict'

const { readFile } = require('fs/promises')
const { resolve } = require('path')
const test = require('ava').default

const { createMetascraper, DEFAULT_PLUGINS } = require('../helpers/bundle')
const { getCase } = require('../helpers/cases')

const metascraper = createMetascraper(['metascraper-x', ...DEFAULT_PLUGINS])

const { url, input } = getCase('x.com (tweet with image)')

test('x.com (tweet with image)', async t => {
  const html = await readFile(resolve(__dirname, '..', input))
  const { logo, ...metadata } = await metascraper({ html, url })
  t.true(logo === null || typeof logo === 'string')
  t.snapshot(metadata)
})
