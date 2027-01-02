import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { runInNewContext } from 'node:vm'
import assert from 'node:assert/strict'

import { waitForBugbot } from '../.github/workflows/wait-for-bugbot.mjs'

const MINUTE = 60_000
const TOO_LARGE = {
  user: { login: 'cursor[bot]' },
  body: '<!-- BUGBOT_TOO_LARGE_TO_REVIEW -->\nThis PR is too large'
}

const bugbot = (status, conclusion = null) => ({
  name: 'Cursor Bugbot',
  status,
  conclusion
})

const run = async ({ checksAt, comments = [] }) => {
  let elapsed = 0
  const result = await waitForBugbot({
    getChecks: async () => checksAt(elapsed),
    getComments: async () => comments,
    now: () => elapsed,
    sleep: async ms => {
      elapsed += ms
    },
    log: () => {}
  })
  return { passed: result.passed, minutes: elapsed / MINUTE }
}

test('follows the conclusion of Bugbot', async () => {
  const expected = {
    success: true,
    neutral: true,
    skipped: true,
    failure: false,
    cancelled: false,
    timed_out: false,
    action_required: false
  }
  for (const [conclusion, passed] of Object.entries(expected)) {
    const result = await run({
      checksAt: () => [bugbot('completed', conclusion)]
    })
    assert.deepEqual(result, { passed, minutes: 0 }, conclusion)
  }
})

test('waits while Bugbot is starting or running', async () => {
  const result = await run({
    checksAt: elapsed => {
      if (elapsed < MINUTE) return []
      if (elapsed < 11 * MINUTE) return [bugbot('in_progress')]
      return [bugbot('completed', 'success')]
    }
  })
  assert.deepEqual(result, { passed: true, minutes: 11 })
})

test('fails when Bugbot never finishes', async () => {
  for (const checks of [[], [bugbot('in_progress')]]) {
    const result = await run({ checksAt: () => checks })
    assert.deepEqual(result, { passed: false, minutes: 20 })
  }
})

test('passes a diff Bugbot refuses as too large', async () => {
  const result = await run({ checksAt: () => [], comments: [TOO_LARGE] })
  assert.deepEqual(result, { passed: true, minutes: 2 })
})

test('an old too large notice does not hide a review', async () => {
  const result = await run({
    checksAt: elapsed =>
      elapsed < MINUTE
        ? []
        : [
            elapsed < 5 * MINUTE
              ? bugbot('in_progress')
              : bugbot('completed', 'failure')
          ],
    comments: [TOO_LARGE]
  })
  assert.deepEqual(result, { passed: false, minutes: 5 })
})

test('only Bugbot can say the diff is too large', async () => {
  const comments = [{ ...TOO_LARGE, user: { login: 'someone' } }]
  const result = await run({ checksAt: () => [], comments })
  assert.equal(result.passed, false)
})

test('retries when GitHub fails', async () => {
  const result = await run({
    checksAt: elapsed => {
      if (elapsed < MINUTE) throw new Error('GitHub answered 502')
      return [bugbot('completed', 'success')]
    }
  })
  assert.deepEqual(result, { passed: true, minutes: 1 })
})

test('the job is skipped only for forks', () => {
  const workflow = readFileSync(
    new URL('../.github/workflows/pull_request.yml', import.meta.url),
    'utf8'
  )
  const job = workflow.split('\n  bugbot:\n')[1].split(/\n {2}\S/)[0]
  const condition = job.match(/^ {4}if: (.*)$/m)[1]
  const runsFor = repo =>
    runInNewContext(condition, {
      github: {
        repository: 'microlinkhq/metascraper',
        event: { pull_request: { head: { repo: { full_name: repo } } } }
      }
    })
  assert.equal(runsFor('microlinkhq/metascraper'), true)
  assert.equal(runsFor('someone/metascraper'), false)
})
