'use strict'

const { readFile } = require('fs/promises')
const test = require('ava').default
const { resolve } = require('path')

const { createMetascraper } = require('../helpers/bundle')
const { getCase } = require('../helpers/cases')

const metascraper = createMetascraper()

const { url, input } = getCase('audiense')

;(process.env.CI ? test.skip : test)('audiense', async t => {
  const html = await readFile(resolve(__dirname, '..', input))
  const { logo, ...metadata } = await metascraper({ html, url })
  t.true(logo === null || typeof logo === 'string')
  t.snapshot(metadata)
})
