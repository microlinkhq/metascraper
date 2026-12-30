'use strict'

const { once } = require('events')
const http = require('http')
const { promisify } = require('util')

module.exports = async (t, address, handler) => {
  const server = http.createServer(handler)
  let connections = 0
  let requests = 0
  server.on('connection', () => connections++)
  server.on('request', () => requests++)
  server.listen(0, address)
  await once(server, 'listening')
  t.teardown(() => {
    server.close()
    server.closeAllConnections()
  })
  return {
    port: server.address().port,
    connections: () => connections,
    requests: () => requests,
    openConnections: promisify(server.getConnections.bind(server)),
    keepIdleConnections: () => {
      server.keepAliveTimeout = 0
    }
  }
}
