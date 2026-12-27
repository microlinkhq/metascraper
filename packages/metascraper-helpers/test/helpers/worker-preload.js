'use strict'

const { isMainThread } = require('worker_threads')

const block = ms =>
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms)

const BEHAVIORS = {
  'never yields': () => block(Infinity),
  'starts slowly': () => block(3000),
  'never exits': () => setInterval(() => {}, 1000)
}

if (!isMainThread) BEHAVIORS[process.env.WORKER_BEHAVIOR]?.()
