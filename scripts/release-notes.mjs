/**
 * Prints the changes of one version from CHANGELOG.md. CI makes the notes of the GitHub release from them.
 *
 * Usage: node scripts/release-notes.mjs <version>
 *
 * It fails when CHANGELOG.md has no changes for the version.
 */
import { readFileSync } from 'node:fs'

const version = process.argv[2]
const lines = readFileSync(new URL('../CHANGELOG.md', import.meta.url), 'utf8').split(/\r?\n/)

const start = lines.findIndex((line) => line.trim() === `### Version ${version}`)
const body = start < 0 ? [] : lines.slice(start + 1)
const end = body.findIndex((line) => /^#{1,3}\s/.test(line))
const notes = (end < 0 ? body : body.slice(0, end)).join('\n').trim()

if (notes === '') {
  console.error(`CHANGELOG.md has no changes for the version ${version}.`)
  process.exit(1)
}

console.log(notes)
