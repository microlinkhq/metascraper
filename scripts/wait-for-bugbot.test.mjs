import { execFile } from 'node:child_process'
import { createServer } from 'node:http'
import { fileURLToPath } from 'node:url'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { runInNewContext } from 'node:vm'
import assert from 'node:assert/strict'

import {
  waitForBugbot,
  waitForBugbotOnGitHub
} from '../.github/workflows/wait-for-bugbot.mjs'

const MINUTE = 60_000
const TOO_LARGE = {
  user: { login: 'cursor[bot]' },
  body: '<!-- BUGBOT_TOO_LARGE_TO_REVIEW -->\nIt changes 1,548 lines and 9 characters.'
}
const REFUSED_DIFF = { additions: 1000, deletions: 548 }

const bugbot = (status, conclusion = null) => ({
  name: 'Cursor Bugbot',
  status,
  conclusion
})

const fakeClock = () => {
  let elapsed = 0
  return {
    now: () => elapsed,
    sleep: async ms => {
      elapsed += ms
    },
    log: () => {}
  }
}

const run = async ({ checksAt, comments = [], diff = REFUSED_DIFF }) => {
  const clock = fakeClock()
  const result = await waitForBugbot({
    ...clock,
    getChecks: async () => checksAt(clock.now()),
    getComments: async () => comments,
    getPullRequest: async () => diff
  })
  return { passed: result.passed, minutes: clock.now() / MINUTE }
}

const workflow = readFileSync(
  new URL('../.github/workflows/pull_request.yml', import.meta.url),
  'utf8'
)

const startGitHub = async (t, answer) => {
  const requests = []
  const server = createServer((request, response) => {
    requests.push(request.url)
    const [status, body] = answer(request.url, requests.length)
    const authorized = request.headers.authorization === 'Bearer token'
    response.writeHead(authorized ? status : 401)
    response.end(JSON.stringify(body))
  })
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  t.after(() => server.close())
  const env = {
    GITHUB_API_URL: `http://127.0.0.1:${server.address().port}`,
    GITHUB_REPOSITORY: 'microlinkhq/metascraper',
    GITHUB_TOKEN: 'token',
    HEAD_SHA: 'abc123',
    PR_NUMBER: '7'
  }
  return { env, requests }
}

const REPO_PATH = '/repos/microlinkhq/metascraper'
const CHECKS_PATH = `${REPO_PATH}/commits/abc123/check-runs?app_id=1210556`
const commentsPath = page =>
  `${REPO_PATH}/issues/7/comments?per_page=100&page=${page}`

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

test('ignores the other checks of Bugbot', async () => {
  const autofix = {
    ...bugbot('completed', 'success'),
    name: 'Cursor Bugbot Autofix'
  }
  const result = await run({
    checksAt: () => [autofix, bugbot('completed', 'failure')]
  })
  assert.equal(result.passed, false)
})

test('a notice covers a diff at least as large as the refused one', async () => {
  for (const [diff, passed] of [
    [{ additions: 1000, deletions: 548 }, true],
    [{ additions: 2000, deletions: 548 }, true],
    [{ additions: 1000, deletions: 547 }, false]
  ]) {
    const result = await run({
      checksAt: () => [],
      comments: [TOO_LARGE],
      diff
    })
    assert.equal(result.passed, passed, JSON.stringify(diff))
  }
})

test('the latest notice is the one that counts', async () => {
  const grown = {
    ...TOO_LARGE,
    body: TOO_LARGE.body.replace('1,548', '9,000')
  }
  const result = await run({
    checksAt: () => [],
    comments: [TOO_LARGE, grown]
  })
  assert.equal(result.passed, false)
})

test('only a too large notice with a size lets the diff pass', async () => {
  for (const body of [
    'It changes 1,548 lines',
    '<!-- BUGBOT_TOO_LARGE_TO_REVIEW -->'
  ]) {
    const comments = [{ ...TOO_LARGE, body }]
    const result = await run({ checksAt: () => [], comments })
    assert.equal(result.passed, false, body)
  }
})

test('reads the pull request only after a notice', async () => {
  let reads = 0
  await waitForBugbot({
    ...fakeClock(),
    getChecks: async () => [],
    getComments: async () => [],
    getPullRequest: async () => reads++
  })
  assert.equal(reads, 0)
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

test('exits with the verdict on the check of the head commit', async t => {
  const script = fileURLToPath(
    new URL('../.github/workflows/wait-for-bugbot.mjs', import.meta.url)
  )
  for (const [conclusion, exitCode] of [
    ['success', 0],
    ['failure', 1]
  ]) {
    const { env, requests } = await startGitHub(t, () => [
      200,
      { check_runs: [bugbot('completed', conclusion)] }
    ])
    const code = await new Promise(resolve =>
      execFile(
        process.execPath,
        [script],
        { env: { ...process.env, ...env }, timeout: 30_000 },
        error => resolve(error ? error.code : 0)
      )
    )
    assert.equal(code, exitCode, conclusion)
    assert.deepEqual(requests, [CHECKS_PATH])
  }
})

test('reads every page of comments', async t => {
  const other = { user: { login: 'someone' }, body: 'hello' }
  const { env, requests } = await startGitHub(t, url => {
    if (url === CHECKS_PATH) return [200, { check_runs: [] }]
    if (url === commentsPath(1)) return [200, Array(100).fill(other)]
    if (url === commentsPath(2)) return [200, [TOO_LARGE]]
    return [200, REFUSED_DIFF]
  })
  const result = await waitForBugbotOnGitHub(env, fakeClock())
  assert.equal(result.passed, true)
  assert.deepEqual(requests.slice(-3), [
    commentsPath(1),
    commentsPath(2),
    `${REPO_PATH}/pulls/7`
  ])
})

test('retries when GitHub answers with an error', async t => {
  const { env, requests } = await startGitHub(t, (url, count) =>
    count === 1
      ? [502, { check_runs: [bugbot('completed', 'failure')] }]
      : [200, { check_runs: [bugbot('completed', 'success')] }]
  )
  const result = await waitForBugbotOnGitHub(env, fakeClock())
  assert.equal(result.passed, true)
  assert.equal(requests.length, 2)
})

test('runs again when a draft is marked ready', () => {
  const types = workflow.match(/^ {4}types: \[(.*)\]$/m)[1].split(', ')
  assert.deepEqual(types, [
    'opened',
    'synchronize',
    'reopened',
    'ready_for_review'
  ])
})

test('the job is skipped only for forks', () => {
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
