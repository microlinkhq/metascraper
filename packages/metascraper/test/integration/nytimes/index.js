'use strict'

const { readFile } = require('fs/promises')
const { resolve } = require('path')
const test = require('ava').default

const { createMetascraper } = require('../helpers/bundle')
const { getCase } = require('../helpers/cases')

const metascraper = createMetascraper([
  'metascraper-author',
  'metascraper-audio',
  'metascraper-date',
  'metascraper-description',
  'metascraper-audio',
  'metascraper-video',
  'metascraper-image',
  'metascraper-lang',
  'metascraper-logo',
  'metascraper-logo-favicon',
  'metascraper-publisher',
  'metascraper-title',
  'metascraper-url',
  'metascraper-readability'
])

test('nytimes (article)', async t => {
  const { url, input } = getCase('nytimes (article)')
  const html = await readFile(resolve(__dirname, '..', input))
  const { logo, ...metadata } = await metascraper({ html, url })
  t.true(logo === null || typeof logo === 'string')
  t.snapshot(metadata)
})

test('nytimes (opinion)', async t => {
  const { url, input } = getCase('nytimes (opinion)')
  const html = await readFile(resolve(__dirname, '..', input))
  const { logo, ...metadata } = await metascraper({ html, url })
  t.true(logo === null || typeof logo === 'string')
  t.snapshot(metadata)
})
