'use strict'

const cheerio = require('cheerio')
const test = require('ava').default

const { createGetIframeCached } = require('..')

const url = 'https://example.com'
const src = `${url}/player`

const countCalls = getIframe => {
  const calls = { count: 0 }
  const getIframeCached = createGetIframeCached((...args) => {
    calls.count += 1
    return getIframe(...args)
  })
  return { calls, getIframeCached }
}

test('a sync getIframe is resolved and cached per src', async t => {
  const iframeDom = cheerio.load('<video src="/video.mp4"></video>')
  const { calls, getIframeCached } = countCalls(() => iframeDom)
  const $ = cheerio.load('')

  t.is(await getIframeCached(url, $, src), iframeDom)
  t.is(await getIframeCached(url, $, src), iframeDom)
  t.is(calls.count, 1)
})

test('a sync getIframe that throws rejects and is retried', async t => {
  const { calls, getIframeCached } = countCalls(() => {
    throw new Error('boom')
  })
  const $ = cheerio.load('')

  await t.throwsAsync(getIframeCached(url, $, src), { message: 'boom' })
  await t.throwsAsync(getIframeCached(url, $, src), { message: 'boom' })
  t.is(calls.count, 2)
})

test('an async getIframe that rejects is retried', async t => {
  const { calls, getIframeCached } = countCalls(async () => {
    throw new Error('boom')
  })
  const $ = cheerio.load('')

  await t.throwsAsync(getIframeCached(url, $, src), { message: 'boom' })
  await t.throwsAsync(getIframeCached(url, $, src), { message: 'boom' })
  t.is(calls.count, 2)
})
