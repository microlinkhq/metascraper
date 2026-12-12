import { readdir, readFile } from 'fs/promises'
import { existsSync } from 'fs'
import { isBuiltin } from 'module'
import { join, relative } from 'path'

const ROOT = process.cwd()
const PACKAGES_PATH = join(ROOT, 'packages')
const TEST_FILE = /\.(js|ts)$/
const TYPES_FILE = /\.d\.ts$/
const BARE_SPECIFIER =
  /(?:\brequire\(|\bimport\(|\bimport\s+|\bfrom\s+)['"]([^'"./][^'"]*)['"]/g
const STRING_LITERAL = /(?:'([\w@./-]+)'|"([\w@./-]+)")/g

const toPackageName = specifier => {
  const segments = specifier.split('/')
  return specifier.startsWith('@')
    ? segments.slice(0, 2).join('/')
    : segments[0]
}

const listFiles = async (dir, pattern) => {
  const entries = await readdir(dir, { withFileTypes: true, recursive: true })
  return entries
    .filter(entry => entry.isFile() && pattern.test(entry.name))
    .map(entry => join(entry.parentPath, entry.name))
}

const requiredPackages = source =>
  [...source.matchAll(BARE_SPECIFIER)]
    .map(([, specifier]) => specifier)
    .filter(specifier => !isBuiltin(specifier))
    .map(toPackageName)

const namedWorkspacePackages = (source, workspaceNames, ownName) =>
  [...source.matchAll(STRING_LITERAL)]
    .map(match => match[1] || match[2])
    .filter(literal => workspaceNames.has(literal) && literal !== ownName)

const CHECKS = [
  {
    kind: 'test',
    dir: 'test',
    pattern: TEST_FILE,
    declared: pkg => ({ ...pkg.dependencies, ...pkg.devDependencies }),
    imports: (source, workspaceNames, pkg) => [
      ...requiredPackages(source),
      ...namedWorkspacePackages(source, workspaceNames, pkg.name)
    ]
  },
  {
    kind: 'types',
    dir: 'src',
    pattern: TYPES_FILE,
    declared: pkg => ({
      ...pkg.dependencies,
      ...pkg.optionalDependencies,
      ...pkg.peerDependencies
    }),
    imports: source => requiredPackages(source)
  }
]

const undeclaredImports = async ({ dir, pkg }, workspaceNames, check) => {
  const sourceDir = join(dir, check.dir)
  if (!existsSync(sourceDir)) return []
  const declared = new Set(Object.keys(check.declared(pkg)))
  const files = await listFiles(sourceDir, check.pattern)
  const problems = await Promise.all(
    files.map(async file => {
      const source = await readFile(file, 'utf8')
      const names = new Set(check.imports(source, workspaceNames, pkg))
      return [...names]
        .filter(name => !declared.has(name))
        .map(name => ({
          file: relative(ROOT, file),
          kind: check.kind,
          name,
          self: name === pkg.name
        }))
    })
  )
  return problems.flat()
}

const describe = ({ file, kind, name, self }) => {
  if (self) {
    return `${file}: loads its own package as '${name}'; require it by relative path`
  }
  if (kind === 'types') {
    return `${file}: '${name}' is not in dependencies, optionalDependencies or peerDependencies`
  }
  return `${file}: '${name}' is not declared in its package.json`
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
    workspacePackages.flatMap(workspacePackage =>
      CHECKS.map(check =>
        undeclaredImports(workspacePackage, workspaceNames, check)
      )
    )
  )
).flat()

for (const problem of problems) console.error(describe(problem))

if (problems.length > 0) process.exit(1)
