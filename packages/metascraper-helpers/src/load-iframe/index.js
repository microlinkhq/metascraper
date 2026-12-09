'use strict'

const { Worker } = require('worker_threads')
const path = require('path')

const SCRIPT_PATH = path.resolve(__dirname, 'worker.js')

const WORKER_REPLY_GRACE_MS = 1000

module.exports = (url, $, { timeout = 5000 } = {}) => {
  const worker = new Worker(SCRIPT_PATH, {
    workerData: { url, html: $.html(), timeout }
  })
  const { promise, resolve, reject } = Promise.withResolvers()
  let settled = false

  const settle = () => {
    if (settled) return false
    settled = true
    clearTimeout(deadline)
    return true
  }

  const onMessage = html => {
    if (!settle()) return
    resolve($.load(html || ''))
    worker.terminate().catch(() => {})
  }

  const onError = error => {
    if (!settle()) return
    reject(error)
    worker.terminate().catch(() => {})
  }

  const onDeadline = () => {
    if (!settle()) return
    resolve($.load(''))
    worker.terminate().catch(() => {})
  }

  const onExit = code => {
    if (!settle()) return
    if (code === 0) {
      resolve($.load(''))
      return
    }
    reject(new Error(`loadIframe worker exited unexpectedly with code ${code}`))
  }

  const deadline = setTimeout(onDeadline, timeout + WORKER_REPLY_GRACE_MS)
  worker.once('message', onMessage)
  worker.once('error', onError)
  worker.once('exit', onExit)
  return promise
}
