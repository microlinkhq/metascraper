'use strict'

const test = require('ava').default

const metascraper = require('metascraper')([
  require('..')(),
  require('metascraper-readability')()
])

const metascraperAuthor = require('metascraper')([require('..')()])

test('twitter:creator is used when no other author markup exists', async t => {
  const metadata = await metascraper({
    html: `
      <meta name="twitter:creator" content="@mayoclinic">
      <meta name="twitter:site" content="@mayoclinic">
      <div class="print"><a href="?p=1">Print</a></div>
      <div class="thin-content-by">By Mayo Clinic Staff</div>
    `,
    url: 'https://www.mayoclinic.org/diseases-conditions/depression/symptoms-causes/syc-20356007'
  })
  t.is(metadata.author, 'mayoclinic')
})

test('meta author wins over twitter:creator', async t => {
  const metadata = await metascraper({
    html: `
      <meta name="author" content="Nina Totenberg">
      <meta name="twitter:creator" content="@npr">
    `,
    url: 'https://www.npr.org/2022/06/24/example'
  })
  t.is(metadata.author, 'Nina Totenberg')
})

test('single-word matches from strict rules are rejected', async t => {
  const metadata = await metascraperAuthor({
    html: '<span class="author">Newsvilla</span>',
    url: 'https://example.com/'
  })
  t.is(metadata.author, null)
})

test('multi-word matches from strict rules are kept', async t => {
  const metadata = await metascraperAuthor({
    html: '<span class="author">Jane Doe</span>',
    url: 'https://example.com/'
  })
  t.is(metadata.author, 'Jane Doe')
})

test('a non-matching strict rule falls through to the next rule', async t => {
  const metadata = await metascraperAuthor({
    html: `
      <a href="/author/banksy">Banksy</a>
      <meta name="twitter:creator" content="@banksy">
    `,
    url: 'https://example.com/'
  })
  t.is(metadata.author, 'banksy')
})

test('a byline with a time is not an author', async t => {
  for (const byline of [
    '6 de mayo de 2022 05:30',
    'May 6, 2022',
    'Updated 5:30 PM',
    'Updated at 5',
    'Posted at 10.30',
    'Updated 17.30 GMT',
    '12 noon',
    'Updated at midnight',
    'noon',
    'midday',
    '5 o’clock',
    'from 9 to 5',
    '5 in the morning'
  ]) {
    const metadata = await metascraperAuthor({
      html: `<div class="byline">${byline}</div>`,
      url: 'https://example.com/'
    })
    t.is(metadata.author, null, byline)
  }
})

test('a byline with a number that is not a time is an author', async t => {
  const metadata = await metascraperAuthor({
    html: '<div class="byline">Team 3.14</div>',
    url: 'https://example.com/'
  })
  t.is(metadata.author, 'Team 3.14')
})
