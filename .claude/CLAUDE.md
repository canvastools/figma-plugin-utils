# figma-plugin-utils

Helpers for the Figma node tree, the colors, the variables and the storage of a plugin. Figma plugins and widgets use the package from npm or from the same pnpm workspace.
It is built with TypeScript and Vite and has no runtime dependencies.

## Structure

- `src/index.ts`: the entry for the plugin sandbox. It exports each helper.
- `src/ui.ts`: the entry `figma-plugin-utils/ui`. It exports only the helpers that do not use the Figma API.
- `docs/`: the documentation for the projects. It goes in the package.
- `scripts/`: the checks of the package and of the version for CI, the notes of a release, and the update of `package-lock.json`.

## Commands

### Development

Commands that do not stop. Start one only when the task needs it.

```bash
npm run watch           # vite build --watch. It writes dist/
```

### Checks

Run them after each change. They change no file in git.

```bash
npm run typecheck
npm run lint
npm run format:check
```

### Fixes

They write the source files. Run one on the files of the task when a check fails.

```bash
npm run format
npm run lint:fix
```

### Build

They write `dist/`. It is not in git. The other projects of the workspace read it, so build after a change that they need.

```bash
npm run build
npm run prod            # format check, lint, typecheck, then build
```

### Dependencies

Run it after a change of `dependencies` or `devDependencies`, and commit the new `package-lock.json`. CI fails without it.

```bash
npm run lockfile        # writes package-lock.json for CI. A new version does not need it
```

## Documents

### Workflow

How a change goes from the branch to the release. The file belongs to the project.

- @workflow.md

### Work and code

How to work with the user, and how to write the code. The files belong to the project.

- @work-with-user.md
- @code-style.md

### Shared rules

The general rules of the work. The section `Shared rules and exceptions` of `knowledge.md` says how to change them.

- @shared/language.md
- @shared/knowledge.md

Claude does not load this file. Read it at its moment:

- [Documents](shared/documents.md): before you change this file or `workflow.md`, or create, split or shorten a rule file.

### Project rules

- [Rules](rules/index.md) - the features and the areas of the project, one file for each. Read the file of a feature before work on it or a review of it. Claude loads this list without an import.
- [Exceptions](rules/exceptions.md) - the cases where a rule does not apply. An exception is stronger than each other rule.
- [Gaps](rules/gaps.md) - what is wrong, not measured, not built or not decided. Read it when you plan work, because Claude does not load it.

### More documents

- @references/glossary.md

The documentation for the projects. Read the file before you change that part:

- @../docs/usage.md - what the package gives and the conventions of all helpers. Each change of a helper follows them.
- [Helpers](../docs/helpers.md): the index of the helpers, in groups.
