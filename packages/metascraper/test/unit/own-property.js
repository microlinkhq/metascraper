'use strict'

const test = require('ava').default

const createMetascraper = require('../..')
const { loadRules, mergeRules } = require('../../src/rules')

const url = 'https://example.com'
const html = '<h1>x</h1>'

const INHERITED_NAMES = Object.getOwnPropertyNames(Object.prototype)

const bundleOf = (propName, rules) =>
  Object.defineProperty({}, propName, { value: rules, enumerable: true })

const answering = value => () => value

const scenarios = {
  'loaded rules': (bundle, opts) =>
    createMetascraper([bundle])({ url, html, ...opts }),
  'inline rules': (bundle, opts) =>
    createMetascraper([])({ url, html, rules: [bundle], ...opts })
}

const assertOwnValue = (t, data, propName, expected) => {
  t.is(Object.getPrototypeOf(data), Object.prototype)
  t.deepEqual(Object.getOwnPropertyDescriptor(data, propName), {
    value: expected,
    writable: true,
    enumerable: true,
    configurable: true
  })
}

for (const propName of INHERITED_NAMES) {
  for (const [scenario, scrape] of Object.entries(scenarios)) {
    for (const [filter, opts] of Object.entries({
      'no filter': {},
      pickPropNames: { pickPropNames: new Set([propName]) },
      omitPropNames: { omitPropNames: new Set(['title']) }
    })) {
      test(`\`${propName}\` with ${scenario} and ${filter}`, async t => {
        const unanswered = bundleOf(propName, [answering(undefined)])
        assertOwnValue(t, await scrape(unanswered, opts), propName, null)

        const answered = bundleOf(propName, [answering({ answer: propName })])
        const data = await scrape(answered, opts)
        assertOwnValue(t, data, propName, data[propName])
        t.deepEqual(data[propName], { answer: propName })
      })
    }
  }

  test(`\`${propName}\` holds only the rules declared for it`, t => {
    const first = answering('first')
    const second = answering('second')
    const inline = answering('inline')

    const loaded = loadRules([
      bundleOf(propName, [first]),
      bundleOf(propName, [second])
    ])
    const merged = mergeRules([bundleOf(propName, [inline])], loaded)
    const inlineOnly = mergeRules([bundleOf(propName, [inline])], [])

    const answersByProp = entries =>
      entries.map(([name, rules]) => [name, rules.map(rule => rule())])

    t.deepEqual(answersByProp(loaded), [[propName, ['first', 'second']]])
    t.deepEqual(answersByProp(merged), [
      [propName, ['inline', 'first', 'second']]
    ])
    t.deepEqual(answersByProp(inlineOnly), [[propName, ['inline']]])
  })

  test(`omitPropNames drops \`${propName}\``, async t => {
    const data = await createMetascraper([
      bundleOf(propName, [answering('loaded')])
    ])({
      url,
      html,
      rules: [bundleOf(propName, [answering('inline')])],
      omitPropNames: new Set([propName])
    })

    t.deepEqual(data, {})
  })
}

test('ordinary names keep their order around an inherited one', t => {
  const rules = [answering(undefined)]
  const loaded = loadRules([
    { title: rules, constructor: rules, author: rules }
  ])
  const merged = mergeRules([{ toString: rules, image: rules }], loaded)
  const names = entries => entries.map(([name]) => name)

  t.deepEqual(names(loaded), ['title', 'constructor', 'author'])
  t.deepEqual(names(merged), [
    'title',
    'constructor',
    'author',
    'toString',
    'image'
  ])
})
