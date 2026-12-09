'use strict'

const test = require('ava').default
const nodeUrl = require('url')

const constructed = []
const { URL: NodeURL } = nodeUrl
nodeUrl.URL = class extends NodeURL {
  constructor (...args) {
    constructed.push(args[0])
    super(...args)
  }
}

const { image, logo } = require('..')

test('a missing image value is rejected without parsing a url', t => {
  for (const validate of [image, logo]) {
    for (const value of [undefined, null, '', 42]) {
      constructed.length = 0
      t.is(validate(value), undefined)
      t.deepEqual(constructed, [])
    }
  }
})
