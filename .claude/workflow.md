# Workflow

How a change goes from the first edit to a release in this project.

## Branches

The project works in the branch `dev`. The main branch is `main`: it always holds a clean version that works, and it changes only through a pull request from `dev`.

- Make each change in `dev`. Do not edit, commit or merge in the local `main`.
- Do not create a branch for a change, and do not propose to delete `dev`.
- Make a commit for each change, also when one pull request has two or more changes.
- Ask the user what to do with old changes that are not in a commit. Propose a commit, to keep them in the folder, or a stash.

## Permissions

| Action                     | Permission                                                                     |
| -------------------------- | ------------------------------------------------------------------------------ |
| Commit                     | Ask each time. The permission includes the push to `dev`                       |
| Pull request               | Ask each time. The permission includes the review and the fixes for CI         |
| Merge                      | Ask each time. "Open a pull request and merge it" is the permission for both   |
| Conflict with `main`       | Ask before the merge of `main` into `dev`. It includes the commit and the push |
| Push to `main`, force push | Do not do it                                                                   |
| Tag, publish               | Do not do it. CI does it                                                       |

An explicit permission of the user for the whole task replaces each question about an action that it names.

## Commit and push

1. Make the change, and write its decisions into the rules, by `Rules during the work` of [`knowledge.md`](shared/knowledge.md).
2. Add a line to `CHANGELOG.md` by [Release](#release).
3. Before each commit, start the skill `web-rulekeeper:project-review` with the task "Check before the commit". It runs only the scripts of the Claude plugin and the group `Checks` of `CLAUDE.md`.
4. Tell the user what to check by hand, and show each new or changed rule. Repeat the steps until the user accepts the change.
5. Ask for the permission, then commit and push at once.
6. Ask: "Continue with changes, open a pull request, or open it and merge it when CI passes?" Skip the question during the steps of a pull request, and when the user asked only for a push.

- Write the message in English, as one command of a maximum of 72 characters: `Remove a cart after 30 days`. Write the reason in the body, when the change does not show it.
- Keep the commit on this computer when the user asks for a commit without a push.
- Stop when the remote has commits that the local branch does not have. Show them and ask what to do.

## Review

The commits of `dev` that `main` does not have get one review, before their pull request. The review then sees how the commits work together. Do not start it after a commit, after a fix for CI, or after a merge of `main` into `dev`.

1. Ask the user what to do with each change that is not in a commit.
2. Before each pull request, start the skill `web-rulekeeper:project-review` in this session, with the task below. Without the skill, give the task to a subagent, because it does not have the opinion of the author.
3. Show each problem, and each candidate that you rejected with the reason. Go on to the pull request only when there is no problem.
4. Wait until the user selects the problems to fix. Fix them, and add each other real problem to `.claude/rules/gaps.md`.
5. Commit the fixes and the gaps together. Then ask: "Continue with changes, review the fixes, or go on to the pull request?"

- Go on only after an explicit yes to the last question. A permission for the whole task that names the pull request is enough when no review problem is open.
- Keep the permission for the merge when the user gave it before the review. Say in the question that the merge follows.
- Review only the commits of the fixes when the user selects the review.

```md
Automatic review of the branch against the rules of the project. Change no file.
Scope: the branch `dev` against `origin/main`.
```

## Pull request

1. Set the version by [Release](#release).
2. Name each failed check and each open problem.
3. Show the title and the description. List all changes of the branch, the checks that passed and the points to check by hand.
4. Say if you ask before the merge, or if the merge follows when CI passes. Name the version that the merge publishes on npm.
5. Open the pull request, then wait for [CI](#ci).

- Write the title and the description in English. Write the title in the form of a message of a commit.
- Ask again before you open it when the user does not know about a failed check or an open problem.
- Ask again also when the branch has a new commit after the review and the last yes. The commit of a version does not count.
- Do not ask again for a new commit when a permission for the whole task names the pull request.

## CI

GitHub Actions runs [`release.yml`](../.github/workflows/release.yml).

| When                     | What CI does                                                                                                                                                                  |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Pull request into `main` | The group `Checks`, the build, `scripts/check-package.mjs`, `scripts/check-version.mjs`, `rules-check.mjs` and `language-check.mjs` of the plugin, the notes of a new version |
| Merge into `main`        | The same checks. Then, only for a version that npm does not have: the tag, the GitHub release and the publish on npm                                                          |

- Wait for the result of the last commit yourself, with `gh pr checks <number> --watch`. Run it again when it fails because the checks do not exist yet.
- Tell the user when CI has no checks after five minutes or no result after 30 minutes, and stop. Stop the watch too, because the command has no time limit.
- When CI fails, read the log and find the cause first.
- Fix a cause in the change yourself, with a maximum of three attempts for one pull request. These commits need no permission.
- Run the failed check on this computer before the commit of a fix. Then push and wait again.
- Do not change CI, and do not remove, skip or weaken a test to make it pass. Stop when a fix needs this, or when it changes what the user agreed to.
- Do not make an attempt when the cause is in CI, for example a missing secret.
- When you stop, show the failed check, its reason and each attempt. Propose the solutions by `Choices` of [`work-with-user.md`](work-with-user.md), and wait.

## Merge

When: CI passes on the last commit, the pull request has no conflict, and the server permits the merge.

1. Ask for the permission, when the user did not give it with the pull request. Say that CI passed and which version the merge publishes on npm.
2. Merge the pull request on the server with a merge commit. After a squash or a rebase, `dev` cannot fast-forward.
3. Stay in `dev` and update it: `git fetch origin`, then `git merge --ff-only origin/main`.
4. Wait for CI of `main` with the two commands below, because it publishes the version. Tell the user at once when it fails, and go on by [`release.md`](rules/release.md).
5. Report what is in `main`, each fix for CI, and the version that npm got.

- Find the run of the merge commit with `gh run list --workflow release.yml --branch main --commit <full sha>`. Run it again while the list is empty.
- Wait for this run with `gh run watch <run-id> --exit-status`. Without `--exit-status`, the command also succeeds when CI fails.
- Apply the time limits of [CI](#ci) to these two commands too.
- Do not turn on the automatic merge of the server.
- Leave the pull request open when the user wants it, or when a person must approve it. Do not go around a rule of the server.
- Leave it open also when a person asks for a change, and tell the user.
- For a conflict, show each place, propose a solution and say what each side loses. After the permission, merge `origin/main` into `dev`, run the checks, commit and push.
- Do not remove the work of another person to solve a conflict. Show both versions, and let the user select.
- Stop when the same pull request has a conflict for the third time.

## Release

**The changelog.** `CHANGELOG.md` says what changed for a person who uses the package.

- Add a line under `### Unpublished` in the same change, only when a user of the package notices the change. Create the section above the last version when it does not exist.
- Put the line into its group, by `CHANGELOG` of [`docs.md`](rules/docs.md).
- Write what the user gets, not how the code changed. The limits of [`language.md`](shared/language.md) do not apply to it.

**The version.** Its commit is the last one before the pull request, so that CI checks the release before the merge.

1. Ask if the pull request is a release. Propose a patch, minor or major version with the reason.
2. Rename `### Unpublished` in `CHANGELOG.md` to `### Version <version>`. Then run `npm version <version> --no-git-tag-version`, which sets the version in `package.json` and in `package-lock.json`.
3. Commit the version and the changelog. Put the changes of the version into the description of the pull request, and do not start a new review.

- Leave the changes under `### Unpublished` when the pull request is not a release. Skip the other steps.
- Keep the version when the open pull request gets a fix. Add the fix to the changelog of the same version.
- Ask again when `main` already has a higher version, or this version with a release on npm or GitHub.
- Keep the version of `main` without a question when neither npm nor GitHub has its release. Its checks failed, and the fix completes it.
- Add such a fix to the section of this version in `CHANGELOG.md`.

**The publish.** The merge of a new version into `main` publishes it: CI creates the tag and the GitHub release, then publishes on npm. How it works, and what to do when it fails, is in [`release.md`](rules/release.md).

- Say before the pull request which version its merge publishes on npm. Nobody can publish the same version again.
- Do not propose a tag.
