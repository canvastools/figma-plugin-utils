---
paths:
  - '.github/workflows/release.yml'
  - 'scripts/check-package.mjs'
  - 'scripts/check-version.mjs'
  - 'scripts/release-notes.mjs'
  - 'scripts/update-lockfile.mjs'
---

# Release on npm

How CI publishes the package after a merge into `main`, and what to do when a run fails.

Start: [`release.yml`](../../.github/workflows/release.yml).

- Do not rename `release.yml`. The settings of the package on npm name this file, and npm accepts a publish only from it.
- Keep `id-token: write` only in the job `release`. The job `checks` also runs on a pull request and publishes nothing.
- Do not publish from a local machine. A local publish skips the checks and the GitHub release, and it contains the local `dist/` as it is.

A merge without a new version runs only the checks. The changes then stay under `### Unpublished` until the next release.
The section of a new version in `CHANGELOG.md` becomes the notes of the GitHub release.

## When a run fails

- **The job `checks` fails on `main`.** Nothing is published. Fix the cause in a new pull request with the same version, by the section `Release` of [`workflow.md`](../workflow.md).
- **The publish on npm fails.** The GitHub release exists, and npm does not have the version. The next step depends on the cause:
  - The cause is not in the code, for example the settings on npm. Fix it, then select `Re-run failed jobs` on the page of the run. The job finds the release and does not create it again.
  - The cause is in the code. Release the fix as a new version. The tag and the archive of the old version stay on the old commit.
