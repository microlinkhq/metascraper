'use strict'

const { readFile } = require('fs/promises')
const { resolve } = require('path')
const test = require('ava').default

const { createMetascraper } = require('../helpers/bundle')
const { getCase } = require('../helpers/cases')

const metascraper = createMetascraper()

const { url, input } = getCase('techmonitor')

;(process.env.CI ? test.skip : test)('techmonitor', async t => {
  const html = await readFile(resolve(__dirname, '..', input))
  const { logo, ...metadata } = await metascraper({ html, url })
  t.true(logo === null || typeof logo === 'string')
  t.snapshot(metadata)
})
