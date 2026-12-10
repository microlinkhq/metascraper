'use strict'

const { readdirSync } = require('fs')
const { join } = require('path')
const test = require('ava').default

const { CASES, getCase } = require('../integration/helpers/cases')
const {
  DEFAULT_PLUGINS,
  withoutPlugins
} = require('../integration/helpers/bundle')

const INTEGRATION_DIR = join(__dirname, '../integration')

const listFixtures = (dir, prefix = '') =>
  readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const name = `${prefix}${entry.name}`
    if (entry.isDirectory()) {
      return listFixtures(join(dir, entry.name), `${name}/`)
    }
    return entry.name.endsWith('.html') ? [name] : []
  })

test('every integration fixture is a case, and every case a fixture', t => {
  const inputs = Object.values(CASES).map(({ input }) => input)
  t.deepEqual(inputs.sort(), listFixtures(INTEGRATION_DIR).sort())
})

test('getCase returns the case registered under that name', t => {
  t.is(getCase('acast'), CASES.acast)
})

test('getCase throws for a name that is not a case', t => {
  for (const name of ['unknown', 'constructor', 'toString', '__proto__']) {
    t.throws(() => getCase(name), {
      message: `Unknown integration case: ${name}`
    })
  }
})

test('withoutPlugins drops the named plugins and keeps the order', t => {
  t.deepEqual(
    withoutPlugins('metascraper-date', 'metascraper-readability'),
    DEFAULT_PLUGINS.filter(
      name => name !== 'metascraper-date' && name !== 'metascraper-readability'
    )
  )
})

test('withoutPlugins throws for a name that is not a default plugin', t => {
  t.throws(() => withoutPlugins('metascraper-readability', 'metascraper-x'), {
    message: 'Not a default plugin: metascraper-x'
  })
})
