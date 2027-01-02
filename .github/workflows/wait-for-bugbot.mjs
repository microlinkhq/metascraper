import { setTimeout as sleepFor } from 'node:timers/promises'
import { pathToFileURL } from 'node:url'

const BUGBOT_APP_ID = 1210556
const BUGBOT_CHECK = 'Cursor Bugbot'
const BUGBOT_LOGIN = 'cursor[bot]'
const TOO_LARGE_MARKER = 'BUGBOT_TOO_LARGE_TO_REVIEW'
const REFUSED_LINES = /changes ([\d,]+) lines/
const PASSING_CONCLUSIONS = ['success', 'neutral', 'skipped']

const POLL_INTERVAL = 15_000
const TOO_LARGE_GRACE = 2 * 60_000
const TIMEOUT = 20 * 60_000
const REQUEST_TIMEOUT = 10_000
const COMMENTS_PER_PAGE = 100

const isTooLargeNotice = ({ user, body }) =>
  user?.login === BUGBOT_LOGIN && body.includes(TOO_LARGE_MARKER)

const refusedLines = ({ body }) =>
  Number(body.match(REFUSED_LINES)?.[1].replaceAll(',', ''))

export const waitForBugbot = async ({
  getChecks,
  getComments,
  getPullRequest,
  now = Date.now,
  sleep = sleepFor,
  log = console.log
}) => {
  const startedAt = now()
  while (now() - startedAt < TIMEOUT) {
    try {
      const check = (await getChecks()).find(
        ({ name }) => name === BUGBOT_CHECK
      )
      if (check?.status === 'completed') {
        return {
          passed: PASSING_CONCLUSIONS.includes(check.conclusion),
          reason: `Bugbot finished: ${check.conclusion}`
        }
      }
      if (!check && now() - startedAt >= TOO_LARGE_GRACE) {
        const notice = (await getComments()).findLast(isTooLargeNotice)
        if (notice) {
          const { additions, deletions } = await getPullRequest()
          if (additions + deletions >= refusedLines(notice)) {
            return { passed: true, reason: 'Bugbot says the diff is too large' }
          }
          log('Bugbot refused a larger diff. Comment `bugbot run` for a review')
        }
      }
      log(check ? `Bugbot is ${check.status}` : 'Bugbot has not started')
    } catch (error) {
      log(`Retrying after: ${error.message}`)
    }
    await sleep(POLL_INTERVAL)
  }
  return {
    passed: false,
    reason: 'Bugbot did not finish in time. Re-run this job once it has.'
  }
}

const createApi = ({ GITHUB_API_URL, GITHUB_REPOSITORY, GITHUB_TOKEN }) => {
  const baseUrl = `${GITHUB_API_URL}/repos/${GITHUB_REPOSITORY}`
  const headers = { authorization: `Bearer ${GITHUB_TOKEN}` }
  return async path => {
    const signal = AbortSignal.timeout(REQUEST_TIMEOUT)
    const response = await fetch(`${baseUrl}/${path}`, { headers, signal })
    if (!response.ok) throw new Error(`GitHub answered ${response.status}`)
    return response.json()
  }
}

const getAllComments = async (api, number) => {
  const comments = []
  for (let page = 1; ; page++) {
    const batch = await api(
      `issues/${number}/comments?per_page=${COMMENTS_PER_PAGE}&page=${page}`
    )
    comments.push(...batch)
    if (batch.length < COMMENTS_PER_PAGE) return comments
  }
}

export const run = (env, options) => {
  const api = createApi(env)
  const checksPath = `commits/${env.HEAD_SHA}/check-runs?app_id=${BUGBOT_APP_ID}`
  return waitForBugbot({
    ...options,
    getChecks: async () => (await api(checksPath)).check_runs,
    getComments: () => getAllComments(api, env.PR_NUMBER),
    getPullRequest: () => api(`pulls/${env.PR_NUMBER}`)
  })
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { passed, reason } = await run(process.env)
  console.log(reason)
  process.exitCode = passed ? 0 : 1
}
