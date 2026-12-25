# Documents for Claude

How to write `CLAUDE.md`, `workflow.md` and a rule file, how to split a rule file and how to link the parts. Read this file before you change one of them, because Claude does not load it.
The place of each fact is in [`knowledge.md`](knowledge.md), and the language is in [`language.md`](language.md).

## `CLAUDE.md`

`CLAUDE.md` is the entry: it says what the project is and where the other knowledge is.

- Write only what the sections of the template name, from the description to the list of the documents. Put each other fact in its own document.
- Put each command in the group of its moment: `Development`, `Checks`, `Fixes`, `Build`, `Release`. Write no empty group, and add a group only for commands that fit none.
- Put a command in `Checks` only when it changes no file. The agent and the review run this group without a question.
- Do not write a part of a command, for example `lint:docs` when `lint` runs it. Add a comment to a command only when its name does not explain it.
- Import a document with `@` only when each task needs it. An import saves no context: Claude loads its full text in each session.
- Use a link for each other document, and write what it holds and when to read it.
- Use a link for a file outside the repository, also for a package that `node_modules` only links to. Claude skips such an import without an approval of the user.
- Add a new file of `.claude/references` to the list. Claude does not find it without the list.

## `workflow.md`

`.claude/workflow.md` is the process of the project. Claude loads it in each session, so keep it short.
The template proposes the sections `Branches`, `Permissions`, `Commit and push`, `Review`, `Pull request`, `CI`, `Merge` and `Release`.

- Change, add or remove a section when the process of the project differs. The project decides the form of this file.
- Write what the agent does, what it asks and where it stops. The commands stay in `CLAUDE.md`.
- Put a check that nobody can skip into CI.
- Move a long procedure that few tasks need into `.claude/references`, with a link and when to read it.

## A rule file

A rule file describes one feature or one area. A task that names a feature then finds its files without a search.

- Put the files of the feature in the field `paths` of the frontmatter. Claude loads the rule by this field.
- Leave out `paths` only when each task needs the rule.
- Start the file with its title and one sentence that says what it covers. Both are also its line in `.claude/rules/index.md`.
- Add a link `Start` when one file explains the rest. Leave it out when there is no such file, for example in a library of components.
- Add `Connections` for what the imports do not show. Leave it out when there are none.
- Update the line of `index.md` when the title or the first sentence changes.

Write what a reader of the code cannot know, and leave out the rest:

- Keep a limit, a prohibition, the reason of a decision, and a connection that the code does not show.
- Remove the steps of a function, a list of its parts, and a text that repeats a name.
- Move a fact about one function into its JSDoc.
- Keep the reason next to its rule when you make a text shorter. A rule without its reason looks like a mistake, and a later change removes it.

## The size

- Write a maximum of 200 lines in a rule file and in `CLAUDE.md`. Split or shorten a file above 300 lines.
- Remove first what the code shows, then split. A split of a text that nobody needs only hides it.

## The split of a rule file

Split a rule file by the files that need each part, not by its length. Two parts with the same `paths` load together, so their split saves nothing.

1. Write next to each section the files that a person changes when the section matters.
2. Join the sections with the same files. Each group is a new file with these files in its `paths`.
3. Put a rule that two or more groups need into the file of the larger area. Its `paths` cover all the groups, so keep it short.
4. Move each section with its full text. Make a text shorter in a separate step, so that the user sees each loss.
5. Name each part by its subject: `generator-draw.md`, not `generator-2.md`.
6. Search `.claude` and `docs` for links to the old file and its headings, and change them. Then update `index.md`.

- Do not split a file when a usual task needs all its parts.
- Leave each file of the old `paths` in the `paths` of one of the new files.

## Links between the rules

A link does not load a file. It costs one line, and the reader opens it only when the task needs it.

- Write a fact in the file of the feature that owns it. Write a link in each other file.
- Say with the link what the reader finds and when to open it, for example: "Read `storage.md` before you change a stored shape."
- Write the rule itself next to the link when a mistake loses data or money. A reader can skip a link.
- Link to a heading when the file has more than one subject. `rules-check` finds a link to a heading that does not exist.
- Do not link to a file only because its subject is near. The index already lists each file.
