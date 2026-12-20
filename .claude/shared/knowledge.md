# Knowledge of the project

Where a fact or a rule goes, and how to keep it true. The language conventions are in [`language.md`](language.md).

## The places

| Knowledge                                                                                                            | Place                            |
| -------------------------------------------------------------------------------------------------------------------- | -------------------------------- |
| What the project is, its structure, its commands, its CI, its steps before a pull request, the list of the documents | `CLAUDE.md`                      |
| One feature or one area: its files, its connections, its rules and decisions                                         | `.claude/rules/<area>.md`        |
| One case where a rule does not apply                                                                                 | `.claude/rules/exceptions.md`    |
| A word of the project and the words that it replaces                                                                 | `.claude/references/glossary.md` |
| A thing that is wrong, not measured or not built                                                                     | `.claude/rules/gaps.md`          |
| One component, hook or function                                                                                      | Its JSDoc                        |
| The reason of one line of the code                                                                                   | A comment next to the line       |
| A procedure of many steps for the agent                                                                              | A skill in `.claude/skills`      |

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
- Write an exception when the rule stays and one case differs. An exception is stronger than each other rule.
- Ask the user before both of these changes.

## `CLAUDE.md`

`CLAUDE.md` is the entry: it says what the project is and where the other knowledge is.

- Write only what the sections of the template name, from the description to the list of the documents. Put each other fact in its own document.
- Put each command in the group of its moment: `Development`, `Checks`, `Fixes`, `Build`, `Release`. Write no empty group, and add a group only for commands that fit none.
- Put a command in `Checks` only when it changes no file. The workflow and the review run this group without a question.
- Do not write a part of a command, for example `lint:docs` when `lint` runs it. Add a comment to a command only when its name does not explain it.
- Put a step into `Before a pull request` only when each pull request needs it. Put a check that nobody can skip into CI.
- Add a description to each document of the list: what it holds and why it is useful.
- Import a document with `@` only when each task needs it. Use a link for each other document, and write when to read it.
- Add a new file of `.claude/references` to the list. Claude does not find it without the list.

## A rule file

A rule file describes one feature or one area. A task that names a feature then finds its files without a search.

- Put the files of the feature in the field `paths` of the frontmatter. Claude loads the rule by this field.
- Update the rule file in the same change that adds, moves or deletes a file of the feature.
- Start the file with its title and one sentence that says what it covers. Both are also its line in `.claude/rules/index.md`.
- Add a link `Start` to the file that explains the rest. Add `Connections` for what the imports do not show.
- Update the line of `index.md` when the title or the first sentence changes.

## Rules during the work

The rules are a part of the change, as the code is. The user accepts them together with the code, before the commit.

- Write a rule in the same change that makes the decision. Do not wait for a request of the user.
- Write only a decision that the code does not show and that a later change can break. Most small changes have none.
- Put the rule into the file that covers the feature, the larger feature or the area. A new feature is often a part of one of them.
- Add the new files of the feature to `paths` of that file.
- Create a rule file only when no file covers the subject. Add its line to `index.md`.
- Change or remove the rule that the change makes false.
- Ask the user for the reason when you do not know it. Do not guess a reason.
- Do not ask for permission before you write into a rule file. An exception and a change of `.claude/shared` still need it.

## Gaps

- Read `.claude/rules/gaps.md` when you plan work. Claude does not load it.
- Write a fact that you measured as measured. Write a fact that you did not measure as a gap.
- Remove a gap in the same change that closes it.
