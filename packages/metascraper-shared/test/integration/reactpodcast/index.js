'use strict'

const { readFile } = require('fs/promises')
const { resolve } = require('path')
const test = require('ava').default

const { createMetascraper, withoutPlugins } = require('../helpers/bundle')
const { getCase } = require('../helpers/cases')

const metascraper = createMetascraper([
  ...withoutPlugins('metascraper-manifest'),
  'metascraper-audio'
])

const { url, input } = getCase('reactpodcast')

test('reactpodcast', async t => {
  const html = await readFile(resolve(__dirname, '..', input))
  const { date, logo, ...metadata } = await metascraper({ html, url })
  // the only time on the page is the clock of the player
  t.is(date, null)
  t.true(logo === null || typeof logo === 'string')
  t.snapshot(metadata)
})
