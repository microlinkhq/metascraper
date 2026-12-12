'use strict'

const { readFile } = require('fs/promises')
const { resolve } = require('path')
const test = require('ava').default

const { createMetascraper } = require('../helpers/bundle')
const { getCase } = require('../helpers/cases')

const metascraper = createMetascraper()

const { url, input } = getCase('fortune')

test('fortune', async t => {
  const html = await readFile(resolve(__dirname, '..', input))
  const metadata = await metascraper({ html, url })
  t.is(metadata.audio, null)
  t.is(metadata.author, 'Kia Kokalitcheva')
  t.is(metadata.date, '2021-04-24T09:18:20.000Z')
  t.true(metadata.description.includes('HackerRank'))
  t.true(metadata.image.startsWith('https://content.fortune.com/'))
  t.is(metadata.lang, 'en')
  t.true(
    typeof metadata.logo === 'string' &&
      (metadata.logo.includes('favicon') ||
        metadata.logo.includes('gstatic.com/faviconV2')),
    `unexpected logo: ${metadata.logo}`
  )
  t.is(metadata.publisher, 'Fortune')
  t.is(
    metadata.title,
    'Why your next job search may involve solving online puzzles'
  )
  t.is(metadata.url, url)
  t.true(
    metadata.video === null ||
      metadata.video.includes('video-files.fortune.com')
  )
})
