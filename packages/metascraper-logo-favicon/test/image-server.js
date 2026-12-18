'use strict'

const test = require('ava').default

const { runImageServer } = require('./helpers')

test('the image server labels each icon as a real server would', async t => {
  const url = await runImageServer(t)

  const contentTypes = await Promise.all(
    ['favicon.ico', 'icon.png', 'icon.svg', ''].map(async pathname => {
      const response = await fetch(`${url}${pathname}`)
      return response.headers.get('content-type')
    })
  )

  t.deepEqual(contentTypes, [
    'image/x-icon',
    'image/png',
    'image/svg+xml',
    'image/png'
  ])
})
