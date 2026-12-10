'use strict'

const test = require('ava').default

const metascraper = require('metascraper')([require('..')()])

const publisherFromTitle = async title => {
  const { publisher } = await metascraper({
    url: 'https://example.com',
    html: `<html><head><title>${title}</title></head></html>`
  })
  return publisher
}

;[
  'Murcia | Wikipedia',
  'Murcia - Wikipedia',
  '| Wikipedia',
  'San Antonio Spurs guard Manu Ginobili... - San Antonio Spurs | Wikipedia',
  'San Antonio Spurs guard Manu Ginobili... | San Antonio Spurs - Wikipedia'
].forEach(input =>
  test(input, async t => t.is(await publisherFromTitle(input), 'Wikipedia'))
)

test('a title without a separator gives no publisher', async t => {
  t.is(await publisherFromTitle('Murcia'), null)
})
