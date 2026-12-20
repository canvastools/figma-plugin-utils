# Exceptions from the rules

The cases where a rule does not apply. An exception is stronger than each other rule.

## Exceptions

- `workflow.md` and `pull-request.md`, the branch: the project works in the branch `dev`. Make the changes there, and open the pull request from `dev` into `main`. Merge it with a merge commit, because a squash or a rebase makes `dev` and `main` diverge. After the merge, stay in `dev` and update it: `git merge --ff-only origin/main`. Do not propose to delete `dev`.
- `release.md`, the question about a version that `main` already has: keep the version without a question when neither npm nor GitHub has its release. The checks of this version failed, and the fix completes it. Add the fix to the section of this version in `CHANGELOG.md`.
- `documentation.md`, the description of an export: it can have more than one paragraph, by [`docs.md`](docs.md). A helper often needs the reason why a simpler way fails.
- `code-style.md`, the names: an export and a public option of the released package keep their names, for example `midpoint` and `select`. A new name breaks the projects. The rule applies to each new export and option.
