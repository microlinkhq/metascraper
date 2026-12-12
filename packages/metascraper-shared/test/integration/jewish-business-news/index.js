'use strict'

const { readFile } = require('fs/promises')
const { resolve } = require('path')
const test = require('ava').default

const { createMetascraper } = require('../helpers/bundle')
const { getCase } = require('../helpers/cases')

const metascraper = createMetascraper()

const { url, input } = getCase('jewish-business-news')

test('jewish-business-news', async t => {
  const html = await readFile(resolve(__dirname, '..', input))
  const { logo, ...metadata } = await metascraper({ html, url })
  t.is(
    logo,
    'https://s3.amazonaws.com/media.jewishbusinessnews.com/2021/06/08195152/logo-full.png'
  )
  t.snapshot(metadata)
})
