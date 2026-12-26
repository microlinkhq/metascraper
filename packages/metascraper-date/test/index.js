'use strict'

const test = require('ava').default

const createMetascraper = opts => require('metascraper')([require('..')(opts)])

const html = `<html><head>
<meta property="article:published_time" content="2020-01-01T00:00:00Z">
<meta property="article:modified_time" content="2021-06-15T00:00:00Z">
</head><body></body></html>`

const url = 'https://example.com/article'

test('returns only `date` by default', async t => {
  const metadata = await createMetascraper()({ html, url })
  t.is(metadata.date, '2021-06-15T00:00:00.000Z')
  t.false('datePublished' in metadata)
  t.false('dateModified' in metadata)
})

test('`datePublished` adds the published date', async t => {
  const metadata = await createMetascraper({ datePublished: true })({
    html,
    url
  })
  t.is(metadata.datePublished, '2020-01-01T00:00:00.000Z')
  t.false('dateModified' in metadata)
})

test('`dateModified` adds the modified date', async t => {
  const metadata = await createMetascraper({ dateModified: true })({
    html,
    url
  })
  t.is(metadata.dateModified, '2021-06-15T00:00:00.000Z')
  t.false('datePublished' in metadata)
})

test('a time without a date falls through to the next rule', async t => {
  const metadata = await createMetascraper({ datePublished: true })({
    html: `
      <h2 class="date-header"><span>Friday, December 23, 2016</span></h2>
      <a href="/2016/12/release.html"><abbr class="published">5:11 AM</abbr></a>
    `,
    url
  })
  t.is(metadata.date, '2016-12-23T12:00:00.000Z')
  t.is(metadata.datePublished, null)
})
