# Knowledge of the project

Where a fact or a rule goes, and how to keep it true. The language conventions are in [`language.md`](language.md).

## The places

| Knowledge                                                                                      | Place                            |
| ---------------------------------------------------------------------------------------------- | -------------------------------- |
| What the project is, its structure, its commands, the list of the documents                    | `CLAUDE.md`                      |
| How a change goes from the branch to the release: the permissions, the review, CI, the version | `.claude/workflow.md`            |
| One feature or one area: its files, its connections, its rules and decisions                   | `.claude/rules/<area>.md`        |
| How to write the code                                                                          | `.claude/rules/code-style.md`    |
| How to write the JSDoc and the comments                                                        | `.claude/rules/documentation.md` |
| One case where a rule does not apply                                                           | `.claude/rules/exceptions.md`    |
| A word of the project and the words that it replaces                                           | `.claude/references/glossary.md` |
| A thing that is wrong, not measured or not built                                               | `.claude/rules/gaps.md`          |
| One component, hook or function                                                                | Its JSDoc                        |
| The reason of one line of the code                                                             | A comment next to the line       |
| A procedure of many steps for the agent                                                        | A skill in `.claude/skills`      |

## General rules

- Search `.claude`, `docs` and the JSDoc before you write. Change the text that exists, or add a link to it.
- Write a fact one time, next to its feature. Two copies of a fact disagree with no error.
- Remove a fact in the same change that makes it false.
- Do not write what the code already shows: a list of files, a list of properties, a type. Only `paths` of a rule file names the files of a feature, because it joins different folders.
- Write a rule as a convention: a fact or a command that is always true for its area.
- Write the reason of a rule when the code does not show it.

## Shared rules and exceptions

The files of `.claude/shared` belong to the project, so the project can change them.

- Change the file of `.claude/shared` when its rule is wrong for the whole project.
- Change a file of `.claude/rules` itself when its rule is wrong. An update of the plugin does not touch it.
- Write an exception when the rule stays and one case differs. An exception is stronger than each other rule.
- Ask the user before an exception, and before a change of `.claude/shared`, `code-style.md` or `documentation.md`. They apply to the whole project.

## The workflow

`.claude/workflow.md` says how a change goes from the branch to the release. It belongs to the project, and an update of the plugin does not change it.

- Write each rule of the process there, from the branches to the release. Do not repeat it in `CLAUDE.md`.
- Change the file itself when the process changes. Do not write an exception for it.
- Ask the user before the change.

## The form of the documents

- Read [`documents.md`](documents.md) before you change `CLAUDE.md` or `workflow.md`, or create, split or shorten a rule file. Claude does not load it.
- Update the rule file in the same change that adds, moves or deletes a file of the feature.
- Read each rule file that a hook or the index names for your files. A change through the shell does not load it.

## Rules during the work

The rules are a part of the change, as the code is.

- Write a rule in the same change that makes the decision. Do not wait for a request of the user.
- Write only a decision that the code does not show and that a later change can break. Most small changes have none.
- Put the rule into the file that covers the feature, the larger feature or the area. A new feature is often a part of one of them.
- Add the new files of the feature to `paths` of that file.
- Create a rule file only when no file covers the subject. Add its line to `index.md`.
- Write the rule, its reason and its limit in two or three sentences. Do not describe how the code works.
- Change or remove the rule that the change makes false.
- Ask the user for the reason when you do not know it. Do not guess a reason.
- Do not ask for permission before you write into the rule file of a feature or an area. The files that apply to the whole project still need it, and so does `workflow.md`.

## Gaps

- Read `.claude/rules/gaps.md` when you plan work. Claude does not load it.
- Write a fact that you measured as measured. Write a fact that you did not measure as a gap.
- Remove a gap in the same change that closes it.
