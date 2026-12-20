# Release

The version, the changelog and the publish of a project with versions. A project without versions does not have this file.
The steps add to [`workflow.md`](workflow.md) and to [`pull-request.md`](pull-request.md). The permissions of `workflow.md` apply here too.

## Changelog

`CHANGELOG.md` says what changed for a person who uses the project. Change it before the commit of the change.

- Add a line for each change that a user of the project notices. Do not add a line for another change.
- Put the line in the section `### Unpublished`, or in `## [Unreleased]` when the file has this form.
- Create the section above the last version when it does not exist. The release gives it the name of the version.
- Write what the user gets, not how the code changed.
- Write it in the language of the documents. The limits of [`language.md`](language.md) do not apply to it.

## Version

When: the review of the branch and the steps of `Before a pull request` are complete, and the pull request is not open.

A new version in the main branch usually starts a release. Its commit is the last one before the pull request, so that CI checks the release before the merge.

1. Ask the user if the pull request is a release. Propose a patch, minor or major version, with the reason from the changes.
2. Skip the next steps when it is not a release. The changes stay in the section `Unpublished` of the changelog.
3. Change the version with the command from the group `Release` of `CLAUDE.md`. Without a command, use the skill `frontend-rulekeeper:project-version`, or do the steps of the group by hand.
4. Run `release:check` when the group `Release` has it.
5. Commit the version and the changelog by the steps of `Commit`. After the push, go on with the pull request without the question of `Commit`.

- Put the changes of the version from the changelog into the description of the pull request.
- Put the changes of one release in one branch. Keep the name of the branch, or name a branch only for the release `release/<version>`, for example `release/1.2.1`.
- Do not start a review after the commit of the version.
- Keep the version when the open pull request gets a fix. Add the fix to the changelog of the same version.
- Ask the user again when the main branch already has this version or a higher one.
- Do not ask about a version when the user asks only for a push.

## Publish

Do not publish a package or a release yourself. The user or CI does this action.

- Tell the user before you open the pull request which version its merge releases, when the merge starts a release.
- Tell the user to push the tag of the version after the release. Skip it when CI creates the tag.
- Do not ask for a tag for a package on npm. The published package is the mark of the release.

## Commands

- Put the commands of a release in the group `Release` of `CLAUDE.md`, after the group `Build`. Run them only by the steps of this file.
