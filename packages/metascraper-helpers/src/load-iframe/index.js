'use strict'

const { Worker } = require('worker_threads')
const path = require('path')

const SCRIPT_PATH = path.resolve(__dirname, 'worker.js')

const WORKER_REPLY_GRACE_MS = 1000

const MAX_TIMER_DELAY_MS = 2 ** 31 - 1

module.exports = (url, $, { timeout: requestedTimeout = 5000 } = {}) => {
  const timeout = Math.min(
    requestedTimeout,
    MAX_TIMER_DELAY_MS - WORKER_REPLY_GRACE_MS
  )
  const worker = new Worker(SCRIPT_PATH, {
    workerData: { url, html: $.html(), timeout }
  })
  const { promise, resolve, reject } = Promise.withResolvers()

  const onMessage = ({ timerStarted, html }) => {
    if (timerStarted) {
      deadline.refresh()
      return
    }
    resolve($.load(html || ''))
    worker.terminate().catch(() => {})
  }

  const onError = error => {
    reject(error)
    worker.terminate().catch(() => {})
  }

  const onDeadline = () => {
    resolve($.load(''))
    worker.terminate().catch(() => {})
  }

  const onExit = code => {
    clearTimeout(deadline)
    if (code === 0) {
      resolve($.load(''))
      return
    }
    reject(new Error(`loadIframe worker exited unexpectedly with code ${code}`))
  }

  const deadline = setTimeout(onDeadline, timeout + WORKER_REPLY_GRACE_MS)
  worker.on('message', onMessage)
  worker.once('error', onError)
  worker.once('exit', onExit)
  return promise
}
