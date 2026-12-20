/**
 * Regenerates package-lock.json for CI.
 *
 * A parent directory can hold a node_modules of its own, for example a pnpm store.
 * Then `npm install --package-lock-only` here resolves each dependency to a symlink in that
 * parent and writes paths like `../node_modules/.pnpm/...`. Such a lockfile installs nothing
 * on a CI runner, and npm still exits 0.
 *
 * So the script builds the lockfile in a temporary directory outside the parent,
 * where npm resolves against the registry, and copies it back.
 *
 * Run this after a change of `dependencies` or `devDependencies`.
 * A plain version bump does not need it.
 */
import { execFileSync } from 'node:child_process'
import { copyFileSync, existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const scratch = mkdtempSync(join(tmpdir(), 'figma-plugin-utils-lock-'))

try {
  copyFileSync(join(root, 'package.json'), join(scratch, 'package.json'))

  // npm keeps the versions of the old lockfile, so a new dependency does not update the other ones.
  const oldLockfile = join(root, 'package-lock.json')
  if (existsSync(oldLockfile)) copyFileSync(oldLockfile, join(scratch, 'package-lock.json'))

  execFileSync('npm', ['install', '--package-lock-only', '--ignore-scripts'], {
    cwd: scratch,
    stdio: 'inherit',
  })

  const lockfile = join(scratch, 'package-lock.json')
  const { packages } = JSON.parse(readFileSync(lockfile, 'utf8'))
  const escaped = Object.keys(packages).filter((path) => path.startsWith('..'))

  if (escaped.length > 0) {
    throw new Error(
      `The generated lockfile still points outside its own tree (${escaped.length} entries, e.g. ${escaped[0]}). ` +
        'npm resolved against the workspace store instead of the registry.',
    )
  }

  copyFileSync(lockfile, join(root, 'package-lock.json'))
  console.log(`\npackage-lock.json updated — ${Object.keys(packages).length - 1} packages.`)
} finally {
  rmSync(scratch, { recursive: true, force: true })
}
