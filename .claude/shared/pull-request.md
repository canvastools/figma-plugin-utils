# Pull request

The steps from a branch with commits to the main branch: the review, the pull request, CI and the merge.
They start when the user wants a pull request. They go to the pull request without a stop only when the review and the steps of the project find no problem. The merge needs the permission of the user. The permissions, the commit and the push are in [`workflow.md`](workflow.md).

## 1. Review

The branch gets one review, before its pull request. The review then sees how the commits work together.

1. Ask the user what to do with each change that is not in a commit.
2. Start the review. Do not ask for permission, because the request for the pull request includes this step.
3. Go on with [the steps of the project](#the-steps-of-the-project) when the review found no problem.
4. Show the problems that the review found and wait. Do not fix a problem before the user selects it.
5. Make the selected fixes. Add each problem that stays to `.claude/rules/gaps.md`, but not one that the user calls false.
6. Show the fixes and the new gaps. Repeat step 5 until the user accepts them.
7. Commit the fixes and the gaps together, by the steps of `Commit`. Skip this step when no file changed.
8. Stop by the section [The stop after the problems](#the-stop-after-the-problems).

The review compares the code and the docs of the branch with the rules of the project.

- Use a review skill of the project or of its plugins, for example `frontend-rulekeeper:project-review`, when there is one.
- Start the skill in this session when it gives the comparison to its own agents, as `project-review` does. A subagent often cannot start them.
- Run each other review in its own subagent. It then reviews the code without the opinion of its author.
- Use the task from the block below in both cases. Its first words say that the review asks no questions.
- Show also each candidate that you rejected, with the reason. You wrote the code, so the user can disagree.
- Do not stop for a rejected candidate alone.
- Do not start a review after a fix for CI.
- Do not start a review after a merge of the main branch into the branch of the change.

```md
Automatic review of the code and the docs against the rules of the project. Change no file.
Scope: the branch `<branch>` against `<origin/main branch, or the local main branch without a remote>`.
Skill: `<the review skill, or none>`.
```

### The stop after the problems

When: the review or a step of the project found a problem, and the user decided about each one.

1. Tell the user what changed and which problems stay open.
2. Ask: "Continue with changes, review the fixes, or go on to the pull request?" Leave out the review when there is no fix.
3. Wait for the answer. Do not start a step of the project, a version or the pull request before it.

- Go on only after an explicit yes to this question. The selection of the problems and the permission for a commit are not this yes.
- Ask it also when the user gave the permissions for the whole task before.
- Review only the commits of the fixes when the user selects the review. Start a full review again only when the user asks for it.
- Go back to the steps of `Commit` when the user selects changes. Ask the same question again after each commit.
- Ask again when the answer is not clear. Do not read it as a yes.
- Keep the permission for the merge when the user gave it before the review. Say in the question that the merge follows.

### The steps of the project

The section `Before a pull request` of `CLAUDE.md` can name more steps. Do them after the review, and after the yes of the user when the review found a problem. Do them one time for each pull request.

- Do each step of the list without a question. Skip this part when `CLAUDE.md` does not have the section.
- Do not start the review of the rules again when the list names it.
- Show the problems that a step found, and wait for the selection of the user. Make the fixes by the steps of `Commit`, then [stop](#the-stop-after-the-problems) again.
- Run only the failed step again after the fixes, when the user agrees to go on.
- Report the result of each step. Write a step that failed or that you cannot do as an open problem.

## 2. Open the pull request

1. Do the section `Version` of `.claude/shared/release.md`, when the project has this file.
2. Tell the user about each failed check. Name also each open problem of the review and of the steps of the project.
3. Show the title and the description to the user. Describe all changes of the branch, not only the last commit.
4. Tell the user if you ask before the merge, or if the merge follows when CI passes. Name what CI starts after the merge, for example a deploy.
5. Open the pull request. Ask for permission first only in the cases below.

Ask before you open it in one of these cases:

- The user did not ask for a pull request.
- The branch has a new commit after the review and after the last yes to [the stop](#the-stop-after-the-problems). The commit of a version that the user selected does not count.
- A check fails or a problem is open, and the user did not know it at the last yes.

Write the pull request by these rules:

- Write the title in the form of a message of a commit.
- Write the changes as a list in the description. Add the checks that passed and the points to check by hand.

## 3. CI

The section `CI` of `CLAUDE.md` says what CI checks. In a project without CI, the group `Checks` on the last commit replaces CI in each step below.

- Wait for the result yourself, and do not ask the user to call you.
- On GitHub, use the skill `frontend-rulekeeper:project-wait-ci`. It stops after 30 minutes.
- Without this skill, look at the checks each two minutes, 15 times at most. On GitHub, use `gh pr checks <number>`.
- Tell the user when CI has no checks after five minutes or no result after 30 minutes, and stop. Do not start the wait again without an answer.
- Read the result for the last commit of the branch, not for an older one.

When CI fails, read the log and find the cause first.

**The cause is in the change.** Fix it yourself, with a maximum of three attempts for one pull request:

1. Make the fix in the same branch and run the failed check on this computer, when it can run there.
2. Commit and push the fix. These commits need no permission.
3. Wait for CI again.

- Do not change CI to make it pass. This includes its files, the config of a check and the list of the checks.
- Do not remove, skip or weaken a test.
- Stop the attempts earlier when a fix needs one of these changes. Stop also when it changes what the user agreed to.

**The cause is in CI**, for example a missing secret, a service that does not answer, or a wrong config. Do not make an attempt.

Write a report to the user when the attempts stop without a result, or when the cause is in CI:

1. Show the failed check, the reason from its log, and each attempt with its result.
2. Propose the solutions by `Choices` of [`work-with-user.md`](work-with-user.md): the consequences of each one, and the one that you recommend.
3. Wait for the permission of the user. Do not change or merge anything before it.

## 4. Merge

When: CI passes on the last commit, the pull request has no conflict, and the server permits the merge.

1. Ask the user for explicit permission for the merge. Say that CI passed, and name what the merge starts, for example a deploy.
2. Skip the question only when the user asked for the pull request and its merge together, for example "open a pull request and merge it".
3. Merge the pull request on the server, not in the local main branch. Do not turn on an automatic merge of the server.
4. Switch to the local main branch and get its latest commits from the remote.
5. Write the report: what is in the main branch, each fix for CI, and what CI started after the merge.
6. Ask the user before you delete the branch of the change.
7. Wait for CI of the main branch in the same way, when it starts there. Tell the user at once when it fails, and propose a fix in a new branch.

- Leave the pull request open when the user asks for it. Tell the user when it is ready.
- Leave it open also when a person must approve it or asks for a change. Tell the user, and do not go around a rule of the server.

When the pull request has a conflict:

1. Show the user each conflict and propose a solution for it. Say what each side loses with this solution.
2. Merge the main branch of the remote into the branch of the change. Solve the conflict there.
3. Run the checks, then commit and push the result. Go on with the step `CI`.

Ask the user for explicit permission before step 2, for each conflict with the main branch. It includes step 3.
Stop and tell the user when the same pull request has a conflict for the third time.
Do not remove the work of another person to solve a conflict. Show both versions, and let the user select.
