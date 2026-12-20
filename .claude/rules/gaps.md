---
paths:
  - '.claude/rules/gaps.md'
---

# Gaps and unfinished work

The open points of the project: what is wrong, not measured or not built. Read this file when you plan work.

## Known wrong, not fixed

- The JSDoc in `src/resolveVariableValueAsync.ts` uses a word that the glossary replaces with "project".
- `initStorageAsync` with `clientStorageAdapter` writes the defaults over the stored data after a failed read. The adapter gives `null` for both cases. `ClientStorage` has its own read and does not have this problem.

## Not measured

## Not built

- The package has no tests.
- CI does not check the language of the JSDoc and the docs. The script `language-check.mjs` of the plugin `frontend-rulekeeper` does it only by hand.
