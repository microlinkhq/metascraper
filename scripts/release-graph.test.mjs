import { readdirSync, readFileSync, realpathSync, existsSync } from 'fs'
import { fileURLToPath, pathToFileURL } from 'url'
import { join } from 'path'
import assert from 'assert/strict'
import test from 'node:test'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const LERNA_CORE = join(
  realpathSync(join(ROOT, 'node_modules/@lerna-lite/cli')),
  '../core/dist/index.js'
)

const { Package, PackageGraph, collectPackages } = await import(
  pathToFileURL(LERNA_CORE)
)

const readJson = path => JSON.parse(readFileSync(path, 'utf8'))

const workspacePackages = () =>
  readdirSync(join(ROOT, 'packages'))
    .map(dir => join(ROOT, 'packages', dir))
    .filter(dir => existsSync(join(dir, 'package.json')))
    .map(dir => new Package(readJson(join(dir, 'package.json')), dir, ROOT))

const versionGraphType = () =>
  readJson(join(ROOT, 'lerna.json')).command?.version?.graphType ??
  'allDependencies'

const runtimeDependents = (packages, name) => {
  const released = new Set([name])
  for (const current of released) {
    for (const pkg of packages) {
      const { dependencies, optionalDependencies } = pkg.toJSON()
      if (current in { ...dependencies, ...optionalDependencies }) {
        released.add(pkg.name)
      }
    }
  }
  return released
}

test('a change releases the package and what depends on it at run time, never what only tests it', () => {
  const packages = workspacePackages()
  const graph = new PackageGraph(packages, versionGraphType())
  const publicPackages = packages.filter(pkg => !pkg.private)

  for (const { name } of publicPackages) {
    const released = collectPackages(graph, {
      isCandidate: node => node.name === name
    })
      .filter(node => !node.pkg.private)
      .map(node => node.name)

    assert.deepEqual(
      released.sort(),
      [...runtimeDependents(publicPackages, name)].sort(),
      `a change to ${name}`
    )
  }
})
