# Exceptions from the rules

The cases where a rule does not apply. An exception is stronger than each other rule.

## Code style

- `Clear before short` in [`code-style.md`](../code-style.md), the names: keep the name of an export and of a public option of the released package, for example `midpoint` and `select`. A new name breaks the projects.
- `Clear before short` in [`code-style.md`](../code-style.md), an error without an action: a helper catches an error and gives its safe answer, for example `false` or `null`. The log follows [`helpers.md`](helpers.md).
