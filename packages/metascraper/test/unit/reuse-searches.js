'use strict'

const test = require('ava').default
const { load } = require('cheerio')
const { $meta } = require('@metascraper/helpers')

const createMetascraper = require('../..')

const url = 'https://example.com'

const metascraper = createMetascraper([
  {
    title: [({ htmlDom }) => $meta('title')(htmlDom)],
    description: [({ htmlDom }) => $meta('description')(htmlDom)],
    author: [({ htmlDom }) => $meta('author')(htmlDom)]
  }
])

test('an extraction searches the document once for all its meta tags', async t => {
  let searches = 0
  const htmlDom = new Proxy(load('<meta name="title" content="hello">'), {
    apply (target, thisArg, args) {
      if (typeof args[0] === 'string') searches += 1
      return Reflect.apply(target, thisArg, args)
    }
  })

  const metadata = await metascraper({ url, htmlDom })

  t.deepEqual(metadata, { title: 'hello', description: null, author: null })
  t.is(searches, 1)
})

test('a document edited between two extractions is read again', async t => {
  const htmlDom = load('<p>empty</p>')
  t.is((await metascraper({ url, htmlDom })).title, null)

  htmlDom('head').append('<meta name="title" content="added">')

  t.is((await metascraper({ url, htmlDom })).title, 'added')
})
