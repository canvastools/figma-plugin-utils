---
paths:
  - 'src/**/*.ts'
  - 'README.md'
  - 'docs/**/*.md'
  - 'CHANGELOG.md'
---

# Documentation of the package

How to write the README, the files of `docs/` and the changelog of the package.

`README.md` is short: what the package is, an example and the list of the files of `docs/`.
The conventions of `language.md` apply to `README.md` too.

The JSDoc is in [`documentation.md`](documentation.md), and the language is in [`language.md`](../shared/language.md).

## The files of `docs`

`docs/` is the documentation for the code that uses the package, next to the JSDoc. It goes into the package.
The reader of `docs/` is a model in a project. It knows the task of the project, not the code of the package.
It must use the package from `docs/` and the JSDoc alone. `docs/usage.md` is the entry, and the `CLAUDE.md` of a project links to it.

- Write in `docs/` a rule that is true for many exports, and the way to put the exports together.
- Write a rule of one export in its JSDoc. Do not repeat a JSDoc in `docs/`.
- Name an export in `docs/` to help the reader find it. Do not copy its fields or its examples.
- Copy a fact of `.claude` to `docs/` only when a project needs it to use the package.
- Do not copy a fact about the code, the build or the release of the package to `docs/`.
- Write each rule from the side of the project: what the project writes in its own code.
- Add each new file to the table `Read before a task` in `docs/usage.md`.
- Change `docs/` in the same change that makes it false.
- Add a row to the table of its group in `docs/helpers.md` for each new helper. Write one or two description sentences in the row.

## CHANGELOG

The general rules are in the section `Release` of [`workflow.md`](../workflow.md).

- Put each line of `### Unpublished` in the group `Added`, `Changed`, `Removed` or `Fixed`.
