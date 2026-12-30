import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { runInNewContext } from 'node:vm'
import assert from 'node:assert/strict'

const RESULTS = ['success', 'failure', 'cancelled', 'skipped']

const workflow = readFileSync(
  new URL('../.github/workflows/pull_request.yml', import.meta.url),
  'utf8'
)
const finish = workflow.split('\n  finish:\n')[1].split(/\n {2}\S/)[0]
const jobNeeds = finish.match(/^ {4}needs: \[(.*)\]$/m)[1].split(', ')
const jobCondition = finish.match(/^ {4}if: (.*)$/m)?.[1]
const steps = finish
  .split(/^ {6}- /m)
  .slice(1)
  .map(step => ({
    name: step.match(/^name: (.*)$/m)[1],
    condition: step.match(/^ {8}if: (.*)$/m)?.[1],
    fails: /^ {8}run: exit 1$/m.test(step)
  }))

const runFinish = results => {
  const needs = Object.fromEntries(
    jobNeeds.map(job => [job, { result: results[job] }])
  )
  const evaluate = condition =>
    runInNewContext(condition, { needs, always: () => true })
  const needsPassed = jobNeeds.every(job => needs[job].result === 'success')
  if (!(jobCondition ? evaluate(jobCondition) : needsPassed)) {
    return { conclusion: 'skipped', ran: [] }
  }
  const ran = []
  for (const { name, condition, fails } of steps) {
    if (condition && !evaluate(condition)) continue
    ran.push(name)
    if (fails) return { conclusion: 'failure', ran }
  }
  return { conclusion: 'success', ran }
}

test('the required `finish` check fails unless `lint` passed', () => {
  for (const lint of RESULTS.filter(result => result !== 'success')) {
    for (const tests of RESULTS) {
      assert.equal(
        runFinish({ lint, test: tests }).conclusion,
        'failure',
        `lint ${lint}, test ${tests}`
      )
    }
  }
})

test('Coveralls is closed only when `lint` and every test passed', () => {
  for (const tests of RESULTS) {
    const { conclusion, ran } = runFinish({ lint: 'success', test: tests })
    assert.equal(conclusion, 'success', `test ${tests}`)
    assert.deepEqual(
      ran,
      tests === 'success' ? ['Coveralls Finished'] : [],
      `test ${tests}`
    )
  }
})
