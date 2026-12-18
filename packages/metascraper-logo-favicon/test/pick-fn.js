'use strict'

const test = require('ava').default

const { pickBiggerSize } = require('..')
const { runServer } = require('./helpers')

const REACHABLE_PATH = '/static/img/favicon.ico'

test('ensure logo is reachable', async t => {
  const url = await runServer(t, async ({ req, res }) => {
    if (new URL(req.url, 'http://localhost').pathname === REACHABLE_PATH) {
      res.setHeader('content-type', 'image/x-icon')
      res.end(Buffer.from([0, 0, 1, 0]))
      return
    }
    res.statusCode = 404
    res.end()
  })
  const toUrl = pathname => new URL(pathname, url).toString()

  const sizes = [
    {
      rel: 'icon',
      type: 'image/png',
      sizes: '16x16',
      href: toUrl('/=w16'),
      url: toUrl('/=w16'),
      size: { height: 16, width: 16, square: true, priority: 80 }
    },
    {
      rel: 'icon',
      type: 'image/png',
      sizes: '32x32',
      href: toUrl('/=w32'),
      url: toUrl('/=w32'),
      size: { height: 32, width: 32, square: true, priority: 160 }
    },
    {
      rel: 'apple-touch-icon-precomposed',
      sizes: '180x180',
      href: toUrl('/=w180'),
      url: toUrl('/=w180'),
      size: { height: 180, width: 180, square: true, priority: 900 }
    },
    {
      rel: 'shortcut icon',
      href: toUrl(`${REACHABLE_PATH}?cache=33c79c9`),
      url: toUrl(`${REACHABLE_PATH}?cache=33c79c9`),
      size: { width: 0, height: 0, square: true, priority: 5 }
    }
  ]

  t.is(await pickBiggerSize(sizes), toUrl(`${REACHABLE_PATH}?cache=33c79c9`))
})
