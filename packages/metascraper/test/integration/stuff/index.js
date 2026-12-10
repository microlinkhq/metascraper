'use strict'

const { readFile } = require('fs/promises')
const test = require('ava').default
const { resolve } = require('path')

const { createMetascraper, withoutPlugins } = require('../helpers/bundle')
const { getCase } = require('../helpers/cases')

const metascraper = createMetascraper([
  ...withoutPlugins('metascraper-manifest'),
  'metascraper-audio'
])

const { url, input } = getCase('stuff')

test('stuff', async t => {
  const html = await readFile(resolve(__dirname, '..', input))
  const { logo, ...metadata } = await metascraper({ html, url })
  t.true(logo === null || typeof logo === 'string')
  t.snapshot(metadata)
})
