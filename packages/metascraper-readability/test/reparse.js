'use strict'

const test = require('ava').default
const cheerio = require('cheerio')

let loads = 0

require.cache[require.resolve('cheerio')].exports = {
  ...cheerio,
  load: (...args) => {
    loads++
    return cheerio.load(...args)
  }
}

const rules = require('..')()

const HTML = `<html><head><title>Once</title></head><body><article><p>${'An article paragraph with enough text to count. '.repeat(
  20
)}</p></article></body></html>`

const countLoads = async htmlDom => {
  loads = 0
  await rules.title({ htmlDom, url: 'https://example.com' })
  return loads
}

test.serial(
  'rules parse a whole document without loading it again',
  async t => {
    t.is(await countLoads(cheerio.load(HTML)), 0)
  }
)

test.serial('rules load a fragment mode document again', async t => {
  t.is(await countLoads(cheerio.load(HTML, null, false)), 1)
})

test.serial('the same direct reading loads the page once', async t => {
  const { readability } = require('..')
  loads = 0
  await readability('https://example.com/direct', HTML)
  await readability('https://example.com/direct', HTML)
  t.is(loads, 1)
})
