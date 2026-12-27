'use strict'

const { isMainThread, resourceLimits } = require('worker_threads')
const fs = require('fs')

const block = ms =>
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms)

const reportReads = () => {
  for (const [target, name] of [
    [fs, 'createReadStream'],
    [fs, 'readFile'],
    [fs, 'readFileSync'],
    [fs, 'open'],
    [fs, 'openSync'],
    [fs.promises, 'readFile'],
    [fs.promises, 'open']
  ]) {
    const original = target[name]
    target[name] = function (file, ...args) {
      if (String(file).includes(process.env.WATCHED_FILE)) {
        fs.writeSync(1, 'read|')
      }
      return original.call(this, file, ...args)
    }
  }
}

const reportHeapLimit = () =>
  fs.writeSync(1, `${resourceLimits.maxOldGenerationSizeMb}|`)

const BEHAVIORS = {
  'reports its heap limit': reportHeapLimit,
  'reports reads': reportReads,
  'never yields': () => block(Infinity),
  'starts slowly': () => block(4000),
  'never exits': () => setInterval(() => {}, 1000)
}

if (!isMainThread) BEHAVIORS[process.env.WORKER_BEHAVIOR]?.()
