import { readdir, readFile } from 'fs/promises'
import { existsSync } from 'fs'
import { isBuiltin } from 'module'
import { dirname, join, relative } from 'path'
import { fileURLToPath } from 'url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const PACKAGES_PATH = join(ROOT, 'packages')
const TEST_FILE = /\.(js|ts)$/
const BARE_SPECIFIER =
  /(?:(require\.resolve)\(|require\(|\bfrom\s+)'([^'./][^']*)'(,?)/g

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

const importedPackages = source =>
  [...source.matchAll(BARE_SPECIFIER)]
    .filter(([, resolve, , withOptions]) => !(resolve && withOptions))
    .map(([, , specifier]) => specifier)
    .filter(specifier => !isBuiltin(specifier))
    .map(toPackageName)

const undeclaredTestImports = async packageDir => {
  const pkg = JSON.parse(await readFile(join(packageDir, 'package.json')))
  const testDir = join(packageDir, 'test')
  if (!existsSync(testDir)) return []
  const declared = new Set(
    Object.keys({ ...pkg.dependencies, ...pkg.devDependencies })
  )
  const files = await listTestFiles(testDir)
  const imports = await Promise.all(
    files.map(async file => ({
      file: relative(ROOT, file),
      names: importedPackages(await readFile(file, 'utf8'))
    }))
  )
  return imports.flatMap(({ file, names }) =>
    names
      .filter(name => !declared.has(name))
      .map(name => ({ file, name, self: name === pkg.name }))
  )
}

const packageDirs = (await readdir(PACKAGES_PATH)).map(name =>
  join(PACKAGES_PATH, name)
)

const problems = (
  await Promise.all(packageDirs.map(undeclaredTestImports))
).flat()

for (const { file, name, self } of problems) {
  console.error(
    self
      ? `${file}: loads its own package as '${name}'; require it by relative path`
      : `${file}: '${name}' is not declared in its package.json`
  )
}

if (problems.length > 0) process.exit(1)
