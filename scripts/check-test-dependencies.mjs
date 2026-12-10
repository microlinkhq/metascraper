import { readdir, readFile } from 'fs/promises'
import { existsSync } from 'fs'
import { isBuiltin } from 'module'
import { join, relative } from 'path'

const ROOT = process.cwd()
const PACKAGES_PATH = join(ROOT, 'packages')
const TEST_FILE = /\.(js|ts)$/
const BARE_SPECIFIER =
  /(?:\brequire\(|\bimport\(|\bimport\s+|\bfrom\s+)'([^'./][^']*)'/g
const STRING_LITERAL = /'([\w@./-]+)'/g

const toPackageName = specifier => {
  const segments = specifier.split('/')
  return specifier.startsWith('@')
    ? segments.slice(0, 2).join('/')
    : segments[0]
}

const listTestFiles = async dir => {
  const entries = await readdir(dir, { withFileTypes: true, recursive: true })
  return entries
    .filter(entry => entry.isFile() && TEST_FILE.test(entry.name))
    .map(entry => join(entry.parentPath, entry.name))
}

const requiredPackages = source =>
  [...source.matchAll(BARE_SPECIFIER)]
    .map(([, specifier]) => specifier)
    .filter(specifier => !isBuiltin(specifier))
    .map(toPackageName)

const namedWorkspacePackages = (source, workspaceNames, ownName) =>
  [...source.matchAll(STRING_LITERAL)]
    .map(([, literal]) => literal)
    .filter(literal => workspaceNames.has(literal) && literal !== ownName)

const undeclaredTestImports = async ({ dir, pkg }, workspaceNames) => {
  const testDir = join(dir, 'test')
  if (!existsSync(testDir)) return []
  const declared = new Set(
    Object.keys({ ...pkg.dependencies, ...pkg.devDependencies })
  )
  const files = await listTestFiles(testDir)
  const problems = await Promise.all(
    files.map(async file => {
      const source = await readFile(file, 'utf8')
      const names = new Set([
        ...requiredPackages(source),
        ...namedWorkspacePackages(source, workspaceNames, pkg.name)
      ])
      return [...names]
        .filter(name => !declared.has(name))
        .map(name => ({
          file: relative(ROOT, file),
          name,
          self: name === pkg.name
        }))
    })
  )
  return problems.flat()
}

const workspacePackages = await Promise.all(
  (await readdir(PACKAGES_PATH))
    .map(name => join(PACKAGES_PATH, name))
    .filter(dir => existsSync(join(dir, 'package.json')))
    .map(async dir => ({
      dir,
      pkg: JSON.parse(await readFile(join(dir, 'package.json')))
    }))
)
const workspaceNames = new Set(workspacePackages.map(({ pkg }) => pkg.name))

const problems = (
  await Promise.all(
    workspacePackages.map(workspacePackage =>
      undeclaredTestImports(workspacePackage, workspaceNames)
    )
  )
).flat()

for (const { file, name, self } of problems) {
  console.error(
    self
      ? `${file}: loads its own package as '${name}'; require it by relative path`
      : `${file}: '${name}' is not declared in its package.json`
  )
}

if (problems.length > 0) process.exit(1)
