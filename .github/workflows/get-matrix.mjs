import { readdir, readFile } from 'fs/promises'
import { existsSync } from 'fs'
import { dirname, join } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))

const packages = []

const packagesPath = join(__dirname, '../../packages')

for (const packagePath of await readdir(packagesPath)) {
  const pkg = join(packagesPath, packagePath, 'package.json')
  if (!existsSync(pkg)) continue
  const { name, scripts } = JSON.parse(await readFile(pkg))
  if (scripts?.test) {
    packages.push({
      name,
      filter: `./packages/${packagePath}`
    })
  }
}

console.log(JSON.stringify({ package: packages }))
