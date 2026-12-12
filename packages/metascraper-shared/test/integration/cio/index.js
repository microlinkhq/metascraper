'use strict'

const { readFile } = require('fs/promises')
const { resolve } = require('path')
const test = require('ava').default

const { createMetascraper } = require('../helpers/bundle')
const { getCase } = require('../helpers/cases')

const metascraper = createMetascraper()

const { url, input } = getCase('cio')

test('cio', async t => {
  const html = await readFile(resolve(__dirname, '..', input))
  const { logo, ...metadata } = await metascraper({ html, url })

  t.true(
    [
      'https://www.cio.com/wp-content/themes/cio-b2b-child-theme/src/static/img/favicon.ico',
      'https://www.cio.com/wp-content/uploads/2023/02/cropped-CIO-favicon-2023.png?w=192',
      'https://www.cio.com/wp-content/uploads/2023/02/cropped-CIO-favicon-2023.png?w=32'
    ].includes(logo),
    `Logo is not in the list: ${logo}`
  )

  t.snapshot(metadata)
})
