/**
 * Checks the version of the package before a release. CI runs it on each pull request to main and on each push to main.
 *
 * It fails when:
 * - the version in package-lock.json is not the version in package.json;
 * - npm does not have the version, and the version is not higher than each version on npm;
 * - npm does not have the version, and CHANGELOG.md still has changes under `### Unpublished`.
 *
 * A version that npm has is normal: the merge publishes nothing, and the changes stay under `### Unpublished`.
 */
import { execFileSync } from 'node:child_process'
import { appendFileSync, readFileSync } from 'node:fs'

const VERSION = /^(\d+)\.(\d+)\.(\d+)(?:-([\w.-]+))?$/

const readText = (file) => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8')

/** Negative when the left version is lower than the right version. A prerelease is lower than its release. */
const compareVersions = (leftVersion, rightVersion) => {
  const [, ...left] = VERSION.exec(leftVersion)
  const [, ...right] = VERSION.exec(rightVersion)

  for (let index = 0; index < 3; index++) {
    const difference = Number(left[index]) - Number(right[index])
    if (difference !== 0) return difference
  }

  const [leftPrerelease, rightPrerelease] = [left[3], right[3]]
  if (leftPrerelease === rightPrerelease) return 0
  if (leftPrerelease === undefined) return 1
  if (rightPrerelease === undefined) return -1

  return leftPrerelease.localeCompare(rightPrerelease, 'en', { numeric: true })
}

/** All versions of the package on npm. An empty list when npm does not have the package. */
const readPublishedVersions = (name) => {
  try {
    const output = execFileSync('npm', ['view', name, 'versions', '--json'], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    })

    return [JSON.parse(output)].flat()
  } catch (error) {
    if (String(error.stderr).includes('E404')) return []
    throw error
  }
}

/** Whether CHANGELOG.md has text between `### Unpublished` and the next heading of a section. */
const hasUnpublishedChanges = () => {
  const lines = readText('CHANGELOG.md').split(/\r?\n/)
  const start = lines.findIndex((line) => /^###\s+Unpublished\s*$/i.test(line))
  if (start < 0) return false

  const body = lines.slice(start + 1)
  const end = body.findIndex((line) => /^#{1,3}\s/.test(line))
  const section = end < 0 ? body : body.slice(0, end)

  return section.some((line) => line.trim() !== '')
}

const errors = []
const { name, version } = JSON.parse(readText('package.json'))
const lockfile = JSON.parse(readText('package-lock.json'))
const lockVersions = [...new Set([lockfile.version, lockfile.packages?.['']?.version])]

if (lockVersions.length !== 1 || lockVersions[0] !== version) {
  errors.push(`package-lock.json: the version is ${lockVersions.join(' / ')}, not ${version} of package.json.`)
}

if (!VERSION.test(version)) {
  errors.push(`package.json: "${version}" is not a version of the form x.y.z.`)
} else {
  const published = readPublishedVersions(name)

  if (!published.includes(version)) {
    const latest = published
      .filter((item) => VERSION.test(item))
      .sort(compareVersions)
      .at(-1)

    if (latest !== undefined && compareVersions(version, latest) < 0) {
      errors.push(`package.json: the new version ${version} is not higher than ${latest}, the highest version on npm.`)
    }
    if (hasUnpublishedChanges()) {
      errors.push(`CHANGELOG.md: "### Unpublished" has changes that the new version ${version} does not contain.`)
    }
  }
}

if (errors.length === 0) {
  console.log(`${name}@${version}: the version is correct.`)
  process.exit(0)
}

for (const message of errors) {
  console.error(process.env.GITHUB_ACTIONS ? `::error title=Version check::${message}` : `✗ ${message}`)
}

if (process.env.GITHUB_STEP_SUMMARY) {
  const lines = ['## ❌ Version check failed', '', ...errors.map((message) => `- ${message}`), '']
  appendFileSync(process.env.GITHUB_STEP_SUMMARY, lines.join('\n'))
}

process.exit(1)
