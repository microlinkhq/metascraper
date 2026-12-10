'use strict'

const { execFile } = require('child_process')
const { promisify } = require('util')
const path = require('path')
const test = require('ava').default

const { findRule } = require('..')

const execFileAsync = promisify(execFile)

test('args are optional', async t => {
  t.is(await findRule([() => 'value']), 'value')
})

test('an empty rule list yields undefined', async t => {
  t.is(await findRule([]), undefined)
})

test('rules are evaluated until one produces a value', async t => {
  const calls = []
  const rule = (name, value) => () => {
    calls.push(name)
    return value
  }

  t.is(
    await findRule([rule('first'), rule('second', 'value'), rule('third')]),
    'value'
  )
  t.deepEqual(calls, ['first', 'second'])
})

test('a rule test skips the rule entirely', async t => {
  const skipped = Object.assign(() => 'skipped', { test: () => false })
  t.is(await findRule([skipped, () => 'value']), 'value')
})

test('validate rejects a candidate and resumes at the next rule', async t => {
  t.is(
    await findRule([() => 'bad', () => 'good'], {
      validate: v => v === 'good'
    }),
    'good'
  )
})

test('validate rejecting every rule returns undefined', async t => {
  t.is(
    await findRule([() => 'a', () => 'b'], { validate: () => false }),
    undefined
  )
})

test('a throwing validate rejects only that candidate', async t => {
  const value = await findRule([() => 'a', () => 'b'], {
    validate: v => {
      if (v === 'a') throw new Error('boom')
      return true
    }
  })

  t.is(value, 'b')
})

test('validate receives the find-rule debug logger', async t => {
  let debug
  await findRule([() => 'value'], {
    validate: (value, args, logger) => {
      debug = logger
      return true
    }
  })

  t.is(typeof debug, 'function')
  t.falsy(debug.enabled)
  t.notThrows(() => debug('validate:custom', { reason: 'test' }))
})

test('a throwing rule is skipped and the next rule runs', async t => {
  const value = await findRule([
    () => {
      throw new Error('boom')
    },
    () => 'fallback'
  ])

  t.is(value, 'fallback')
})

test('a rejecting async rule is skipped and the next rule runs', async t => {
  const value = await findRule([
    async () => {
      throw new Error('boom')
    },
    () => 'fallback'
  ])

  t.is(value, 'fallback')
})

test('a throwing rule test is skipped and the next rule runs', async t => {
  const brokenTest = Object.assign(() => 'unreachable', {
    test: () => {
      throw new Error('boom')
    }
  })

  t.is(await findRule([brokenTest, () => 'fallback']), 'fallback')
})

test('every rule throwing yields undefined', async t => {
  const throwing = () => {
    throw new Error('boom')
  }

  t.is(await findRule([() => undefined, throwing, throwing]), undefined)
})

test('a throwing rule is logged with its bundle, property and position', async t => {
  const script = `
    const { findRule } = require('.')
    const throwing = Object.assign(() => { throw new TypeError('boom') }, { pkgName: 'metascraper-broken' })
    const fallback = Object.assign(() => 'fallback', { pkgName: 'metascraper-fallback' })
    findRule([() => undefined, throwing, fallback], {}, 'title')
  `
  const { stderr } = await execFileAsync(process.execPath, ['-e', script], {
    cwd: path.resolve(__dirname, '..'),
    env: {
      ...process.env,
      DEBUG: 'metascraper:find-rule',
      DEBUG_COLORS: 'false'
    }
  })

  const errorLog = stderr.split('\n').find(line => line.includes('rule:error'))
  t.truthy(errorLog)
  t.true(errorLog.includes('pkgName=metascraper-broken'))
  t.true(errorLog.includes('propName=title'))
  t.true(errorLog.includes('index=1'))
  t.true(errorLog.includes('errorName=TypeError'))
  t.true(errorLog.includes('errorMessage=boom'))
  t.true(stderr.includes('metascraper-fallback:title:2:true'))
})

test('a rule rejecting without a reason is skipped', async t => {
  const noReason = undefined
  const rejecting = async () => {
    throw noReason
  }

  t.is(await findRule([rejecting, () => 'fallback']), 'fallback')
})

test('a rule entry that is not a function is skipped', async t => {
  t.is(await findRule([undefined, () => 'fallback']), 'fallback')
})
