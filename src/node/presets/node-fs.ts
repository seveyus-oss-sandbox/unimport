import type { Import } from '../../types'

const FS_PROMISES = ['readFile', 'writeFile', 'mkdir', 'rm', 'stat']

function nodeFsImports(): Import[] {
  return FS_PROMISES.map(name => ({ name, as: name, from: 'node:fs/promises' }))
}

export default nodeFsImports
