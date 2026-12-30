'use strict'

const { default: listen } = require('async-listen')
const { createServer, request } = require('http')

const closeServer = server =>
  require('util').promisify(server.close.bind(server))()

const runServer = async (t, handler, opts) => {
  const server = createServer(async (req, res) => {
    try {
      await handler({ req, res })
    } catch (error) {
      console.error(error)
      res.statusCode = 500
      res.end()
    }
  })
  const url = await listen(server, { port: 0, host: '127.0.0.1', ...opts })
  t.teardown(() => closeServer(server))
  return url.toString()
}

const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47])

const CONTENT_TYPE_BY_EXTENSION = {
  ico: 'image/x-icon',
  svg: 'image/svg+xml'
}

const runImageServer = t =>
  runServer(t, async ({ req, res }) => {
    const { pathname } = new URL(req.url, 'http://localhost')
    const extension = pathname.split('.').pop()
    res.setHeader(
      'content-type',
      CONTENT_TYPE_BY_EXTENSION[extension] ?? 'image/png'
    )
    res.end(PNG_SIGNATURE)
  })

const routeTo = serverUrl => (url, options, callback) => {
  const { hostname, port } = new URL(serverUrl)
  return request(
    {
      ...options,
      agent: undefined,
      protocol: 'http:',
      hostname,
      host: hostname,
      port,
      path: url.pathname,
      headers: { ...options.headers, host: url.hostname }
    },
    callback
  )
}

module.exports = { routeTo, runServer, runImageServer }
