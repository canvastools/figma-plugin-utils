---
paths:
  - '.claude/rules/gaps.md'
---

# Gaps and unfinished work

The open points of the project: what is wrong, not measured or not built. Read this file when you plan work.

## Known wrong, not fixed

- `initStorageAsync` with `clientStorageAdapter` writes the defaults over the stored data after a failed read. The adapter gives `null` for both cases. `ClientStorage` has its own read and does not have this problem.

## Not measured

## Not built

- The package has no tests.
