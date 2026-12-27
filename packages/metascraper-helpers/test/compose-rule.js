'use strict'

const test = require('ava').default

const { composeRule } = require('..')

const url = 'https://example.com'

for (const name of Object.getOwnPropertyNames(Object.prototype)) {
  test(`\`${name}\` names no validator`, async t => {
    const compose = data => composeRule(async () => data)

    for (const data of [{}, Object.fromEntries([[name, 'value']])]) {
      t.is(await compose(data)({ from: name })({ url }), undefined)
    }
    t.is(
      await compose({ field: 'value' })({ from: 'field', to: name })({ url }),
      undefined
    )
  })
}

test('a known name is answered by its validator', async t => {
  const compose = composeRule(async () => ({ title: 'title', name: 'name' }))

  t.is(await compose({ from: 'title' })({ url }), 'title')
  t.is(await compose({ from: 'name', to: 'author' })({ url }), 'name')
  t.is(await compose({ from: 'name' })({ url }), undefined)
})
