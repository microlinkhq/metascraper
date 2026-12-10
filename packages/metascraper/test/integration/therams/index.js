'use strict'

const { readFile } = require('fs/promises')
const { resolve } = require('path')
const test = require('ava').default

const { createMetascraper, withoutPlugins } = require('../helpers/bundle')
const { getCase } = require('../helpers/cases')

const metascraper = createMetascraper(withoutPlugins('metascraper-manifest'))

const { url, input } = getCase('therams')

test('therams', async t => {
  const html = await readFile(resolve(__dirname, '..', input))
  const { logo, ...metadata } = await metascraper({ html, url })
  t.true(logo === null || typeof logo === 'string')
  t.snapshot(metadata)
})
