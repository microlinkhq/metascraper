import { spawnSync } from 'child_process'
import { fileURLToPath } from 'url'
import assert from 'assert/strict'
import test from 'node:test'

const CHECKER = fileURLToPath(
  new URL('./check-dependencies.mjs', import.meta.url)
)
const FIXTURE_ROOT = fileURLToPath(
  new URL('./fixtures/check-dependencies', import.meta.url)
)

test('reports every test and types import its package.json does not declare', () => {
  const { status, stderr } = spawnSync(process.execPath, [CHECKER], {
    cwd: FIXTURE_ROOT,
    encoding: 'utf8'
  })

  assert.equal(status, 1)
  assert.deepEqual(stderr.trim().split('\n').sort(), [
    "packages/undeclared/src/index.d.ts: 'dev-only-type' is not in dependencies, optionalDependencies or peerDependencies",
    "packages/undeclared/src/index.d.ts: 'missing-types-dependency' is not in dependencies, optionalDependencies or peerDependencies",
    "packages/undeclared/src/index.d.ts: loads its own package as 'undeclared'; require it by relative path",
    "packages/undeclared/test/index.js: 'fixture-plugin' is not declared in its package.json",
    "packages/undeclared/test/index.js: 'fixture-quoted' is not declared in its package.json",
    "packages/undeclared/test/index.js: 'missing-dependency' is not declared in its package.json",
    "packages/undeclared/test/index.js: 'missing-dynamic-dependency' is not declared in its package.json",
    "packages/undeclared/test/index.js: loads its own package as 'undeclared'; require it by relative path",
    "packages/undeclared/test/types/index.test-d.ts: 'fixture-double' is not declared in its package.json",
    "packages/undeclared/test/types/index.test-d.ts: 'missing-side-effect-dependency' is not declared in its package.json",
    "packages/undeclared/test/types/index.test-d.ts: 'missing-type-dependency' is not declared in its package.json"
  ])
})
