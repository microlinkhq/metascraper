'use strict'

const { readFile } = require('fs/promises')
const { resolve } = require('path')
const test = require('ava').default

const { createMetascraper } = require('../helpers/bundle')
const { getCase } = require('../helpers/cases')

const metascraper = createMetascraper([
  'metascraper-author',
  'metascraper-date',
  'metascraper-description',
  'metascraper-audio',
  'metascraper-video',
  'metascraper-image',
  'metascraper-lang',
  'metascraper-logo',
  'metascraper-publisher',
  'metascraper-title',
  'metascraper-url',
  'metascraper-readability',
  'metascraper-audio'
])

const { url, input } = getCase('substack')

test('substack', async t => {
  const html = await readFile(resolve(__dirname, '..', input))
  const { date, logo, ...metadata } = await metascraper({ html, url })
  t.is(typeof date, 'string')
  t.is(logo, null)
  t.snapshot(metadata)
})
