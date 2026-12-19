import type { Import } from '../types'
import { existsSync, promises as fs } from 'node:fs'
import os from 'node:os'
import { join } from 'pathe'

const CACHE_DIR = /* #__PURE__ */ join(os.tmpdir(), 'unimport', 'resolved')

function cacheFile(name: string) {
  return join(CACHE_DIR, `${name.replace(/[^\w.-]/g, '_')}.json`)
}

export async function readResolvedImports(name: string): Promise<Import[] | undefined> {
  const file = cacheFile(name)
  if (!existsSync(file))
    return undefined
  return JSON.parse(await fs.readFile(file, 'utf-8'))
}

export async function writeResolvedImports(name: string, imports: Import[]) {
  await fs.mkdir(CACHE_DIR, { recursive: true })
  await fs.writeFile(cacheFile(name), JSON.stringify(imports), 'utf-8')
}
