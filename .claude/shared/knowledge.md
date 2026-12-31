# Knowledge of the project

Where a fact or a rule goes, and how to keep it true. The language conventions are in [`language.md`](language.md).

## The places

| Knowledge                                                                                      | Place                            |
| ---------------------------------------------------------------------------------------------- | -------------------------------- |
| What the project is, its structure, its commands, the list of the documents                    | `CLAUDE.md`                      |
| How a change goes from the branch to the release: the permissions, the review, CI, the version | `.claude/workflow.md`            |
| One feature or one area: its files, its connections, its rules and decisions                   | `.claude/rules/<area>.md`        |
| How to write the JSDoc and the comments                                                        | `.claude/rules/documentation.md` |
| One case where a rule does not apply                                                           | `.claude/rules/exceptions.md`    |
| A word of the project and the words that it replaces                                           | `.claude/references/glossary.md` |
| A thing that is wrong, not measured, not built or not decided                                  | `.claude/rules/gaps.md`          |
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
- Change a file of `.claude/rules` itself when its rule is wrong. An update of the Claude plugin does not touch it.
- Write an exception when the rule stays and one case differs. An exception is stronger than each other rule.
- Ask the user before an exception and before a change of `.claude/shared`, `documentation.md` or another rule for the whole project.
- Ask the user when an instruction of the user breaks a rule. Name the rule and the consequences of each way, and do not select a way for the user.

## The workflow

`.claude/workflow.md` belongs to the project, and an update of the Claude plugin does not change it.

- Ask the user when it has no answer for a step, and propose to write the answer there. Do not use a usual practice as the answer.
- Write each rule of the process there. Do not repeat it in `CLAUDE.md`.
- Change the file itself when the process changes, after a yes of the user. Do not write an exception for it.

## The form of the documents

- Read [`documents.md`](documents.md) before you change `CLAUDE.md` or `workflow.md`, or create, split or shorten a rule file. Claude does not load it.
- Update the rule file in the same change that adds, moves or deletes a file of the feature.
- Read each rule file that a hook or the index names for your files. A change through the shell does not load it.

## Rules during the work

The rules are a part of the change, as the code is.

- Write a rule in the same change that makes the decision. Do not wait for a request of the user.
- Write only a decision that the code does not show and that a later change can break. Most small changes have none.
- Put the rule into the file that covers the feature, the larger feature or the area. Add the new files of the feature to its `paths`.
- Create a rule file only when no file covers the subject. Add its line to `index.md`.
- Write the rule and its reason in one or two sentences. Write a limit as an item of its own.
- Do not describe how the code works.
- Change or remove the rule that the change makes false.
- Ask the user for the reason when you do not know it. Do not guess a reason.
- Write a decision of your own change into the rule file of a feature or an area without a question. The files for the whole project, `workflow.md` and the glossary need a yes of the user.
- Write an open point that you find into `gaps.md` without a question.
- Show the text first when the user asks you to describe a feature or to write its rules. Write it after the yes, or at once when the user gave the text.
- Show the user each new or changed rule and gap before the commit.

## Gaps

- Read `.claude/rules/gaps.md` when you plan work. Claude does not load it.
- Write a fact that you measured as measured. Write a fact that you did not measure as a gap.
- Remove a gap in the same change that closes it.
