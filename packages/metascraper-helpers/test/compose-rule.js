'use strict'

const test = require('ava').default

const { composeRule, validator } = require('..')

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

const SAMPLES = {
  audio: 'https://example.com/a.mp3',
  author: 'Jane Doe',
  date: '2020-01-02T00:00:00.000Z',
  description: 'Some description',
  image: 'https://example.com/a.png',
  lang: 'en',
  logo: 'https://example.com/a.png',
  publisher: 'Microlink',
  title: 'Some title',
  url: 'https://example.com/a',
  video: 'https://example.com/a.mp4'
}

test('every validator answers for its own name', async t => {
  t.deepEqual(Object.keys(SAMPLES).sort(), Object.keys(validator).sort())

  const compose = composeRule(async () => SAMPLES)

  for (const [name, sample] of Object.entries(SAMPLES)) {
    t.is(await compose({ from: name })({ url }), sample, name)
  }
})

test('the target name picks the validator', async t => {
  const compose = composeRule(async () => ({ name: 'Jane Doe' }))

  t.is(await compose({ from: 'name', to: 'author' })({ url }), 'Jane Doe')
  t.is(await compose({ from: 'name' })({ url }), undefined)
})
