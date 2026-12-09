'use strict'

const test = require('ava').default

const createMetascraper = require('../..')

const url = 'https://example.com'

test('reusing one bundle list keeps every instance on the same rules', async t => {
  const calls = []
  const bundles = [
    { title: [() => calls.push('first')] },
    { title: [() => calls.push('second')] }
  ]

  createMetascraper(bundles)
  createMetascraper(bundles)
  const metascraper = createMetascraper(bundles)

  await metascraper({ url, rules: [{ title: [() => undefined] }] })
  t.deepEqual(calls, ['first'])
  t.is(bundles[0].title.length, 1)
})

test('a bundle `test` gates only that bundle, even when a rule is shared', async t => {
  const shared = () => 'shared'
  const open = createMetascraper([{ title: [shared] }])
  createMetascraper([{ test: () => false, title: [shared] }])

  t.is((await open({ url })).title, 'shared')
})

test('an inline `test` does not stick to the rule on later calls', async t => {
  const shared = () => 'shared'
  const metascraper = createMetascraper([])

  await metascraper({ url, rules: [{ test: () => false, title: [shared] }] })
  t.is(
    (await metascraper({ url, rules: [{ title: [shared] }] })).title,
    'shared'
  )
})

test('a missing rule nulls only its own property', async t => {
  const metascraper = createMetascraper([{ title: () => 'title' }])
  for (const missing of [undefined, null, [undefined]]) {
    const metadata = await metascraper({
      url,
      rules: [{ author: missing, description: () => 'description' }]
    })
    t.deepEqual(metadata, {
      author: null,
      description: 'description',
      title: 'title'
    })
  }
})

test('a rule-level `test` gates the rule when its bundle has none', async t => {
  const gated = Object.assign(() => 'gated', { test: () => false })
  const metascraper = createMetascraper([{ title: [gated, () => 'open'] }])

  t.is((await metascraper({ url })).title, 'open')
})
