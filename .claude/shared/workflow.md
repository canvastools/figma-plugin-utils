# Workflow of a change

The steps from a change to a commit and a push. A change gets into the main branch only through a pull request.
The main branch is `main`, or the branch with the same role in the project. It always holds a clean version that works.

- Read [`pull-request.md`](pull-request.md) before a review of a branch, a pull request or a merge. Claude does not load it.

## Permissions

The user gives explicit permission for each commit and each pull request. A permission for one does not apply to the next one, unless the user gave it for the whole task.

- The permission for a commit includes its push to the branch of the change. For the first commit of a repository, it includes the push to the main branch.
- The permission for a pull request includes its fixes for CI, by the limits of `pull-request.md`. It does not include the merge.
- Each merge needs its own permission. A request for the pull request and its merge together is the permission for both, for example "open a pull request and merge it".
- Only the user gives a permission. Another agent can only pass it on, by `Work between agents` of [`work-with-user.md`](work-with-user.md).
- Read a request as the permission for each action that it names. An answer such as "all is good, commit" permits the commit, but not the pull request.
- Ask again for the pull request only in the cases of `pull-request.md`. Ask the question after the problems of a review each time.

A command can delete work that is in no commit, and git cannot restore it. It always needs its own permission.

- Ask before `git reset --hard`, `git clean`, `git restore`, `git checkout` of a file, `git stash drop` and `git branch -D`. Name the files or the commits that the command deletes.
- Ask before you delete a file that git does not have.
- Remove your own wrong change with an edit of the file. The file can also hold changes of the user.

A commit goes to the remote at once, and a secret stays in its history.

- Do not commit a password, a key, a token or a file that has one, such as `.env`. Add the file to `.gitignore`.
- Tell the user at once when a commit already has a secret. The user must replace it, because the removal of the file is not enough.

## 1. Branch

- Make changes in a branch. Do not edit, commit or merge in the local main branch.
- Make the first commit of a repository without commits in the main branch. No branch can start before it.
- Stay in the active branch until the merge of its pull request, when it is not the main branch.
- Create a branch with `git switch -c` when the main branch is active, or after the merge of the active branch.
- Start a new branch from the latest main branch of the remote.
- Name the branch by its change: `feature/cart-expiry`, `fix/cart-total`, `docs/cart`, `chore/update-tools`. Write the name in the plan.
- Put two or more changes in one branch when the user wants one pull request for them. Make a commit for each change.
- Ask the user what to do with old changes that are not in a commit. Propose to commit them, to keep them in the branch, or to stash them.

## 2. Commit

1. Make the change.
2. Write the decisions of the change into the rules, by `Rules during the work` of [`knowledge.md`](knowledge.md). Skip this step when the change has none.
3. Run the checks of the project. They are in `Commands` of `CLAUDE.md`, in the group `Checks`.
4. Tell the user what to check by hand, and show each new or changed rule.
5. Repeat these steps until the user accepts the change and its rules.
6. Ask the user for explicit permission before each commit. The fixes for CI in `pull-request.md` are the only exception.
7. Push the commit at once, by the section `Push`.
8. Ask after the push: "Continue with changes, open a pull request, or open it and merge it when CI passes?" During the steps of `pull-request.md`, go on by that file instead.

- Write the message as one command of a maximum of 72 characters: `Remove a cart after 30 days`. Write the reason in the body, when the change does not show it.
- Do not start a review after a commit. The review of the branch is a step of [`pull-request.md`](pull-request.md).

## 3. Push

When: after each commit in the branch of the change and after the first commit of a repository, without a question.

- Set the branch of the remote at the first push: `git push -u <remote> <branch>`.
- Stop when the remote has commits that the local branch does not have. Show them to the user and ask what to do.
- Keep the commit on this computer when the user asks for a commit without a push.
- Do not ask about a pull request when the user asks only for a push.
- Push only the branch of the change. Do not push to the main branch, except its first commit.
- Do not use a force push.
