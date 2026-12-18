'use strict'

const test = require('ava').default

const { createFavicon } = require('..')

const { runServer, runImageServer } = require('./helpers')

const serveFavicon = (t, contentType) =>
  runServer(t, async ({ res }) => {
    res.setHeader('content-type', contentType)
    res.end(Buffer.from([0, 0, 1, 0]))
  })

const faviconPNG = createFavicon(['png', ['image/png']])
const faviconICO = createFavicon([
  'ico',
  ['image/vnd.microsoft.icon', 'image/x-icon']
])

test('return undefined if favicon is not reachable', async t => {
  const url = await runServer(t, async ({ res }) => {
    res.statusCode = 404
    res.end()
  })
  t.is(await faviconICO(url), undefined)
})

test('return undefined if the favicon host does not resolve', async t => {
  t.is(await faviconICO('https://favicon.invalid'), undefined)
})

test("don't resolve favicon.ico with no content-type", async t => {
  const url = await runServer(t, async ({ res }) => {
    res.end('<svg></svg>')
  })
  t.is(await faviconICO(url), undefined)
})

test("don't resolve favicon.png with no content-type", async t => {
  const url = await runServer(t, async ({ res }) => {
    res.end('<svg></svg>')
  })
  t.is(await faviconPNG(url), undefined)
})

test("don't resolve favicon.ico with no valid content-type", async t => {
  const url = await runServer(t, async ({ res }) => {
    res.setHeader('content-type', 'image/svg+xml; charset=utf-8')
    res.end('<svg></svg>')
  })
  t.is(await faviconICO(url), undefined)
})

test("don't resolve favicon.png with unmatched content-type", async t => {
  const url = await serveFavicon(t, 'image/jpeg')
  t.is(await faviconPNG(url), undefined)
})

test("favicon.png with 'image/png' content-type", async t => {
  const url = await serveFavicon(t, 'image/png')
  t.is(await faviconPNG(url), `${url}favicon.png`)
})

test("favicon.ico with 'image/vnd.microsoft.icon' content-type", async t => {
  const url = await serveFavicon(t, 'image/vnd.microsoft.icon')
  t.is(await faviconICO(url), `${url}favicon.ico`)
})

test("favicon.ico with 'image/x-icon' content-type", async t => {
  const url = await serveFavicon(t, 'image/x-icon')
  t.is(await faviconICO(url), `${url}favicon.ico`)
})

test('handle redirects', async t => {
  const targetUrl = await runImageServer(t)
  const url = await runServer(t, async ({ res }) => {
    res.writeHead(301, { Location: `${targetUrl}favicon.ico` })
    res.end()
  })
  t.is(await faviconICO(url), `${targetUrl}favicon.ico`)
})
