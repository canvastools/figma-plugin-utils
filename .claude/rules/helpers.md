---
paths:
  - 'src/**'
---

# Helpers

The files, the names, the types and the exports of the helpers and the stores.

Start: [`src/index.ts`](../../src/index.ts). The conventions that a project sees are in [`docs/usage.md`](../../docs/usage.md).

- One helper in one file of `src/`, named as the helper: `getPageOfNode.ts` exports `getPageOfNode`.
- Export each helper from `src/index.ts`, types with `export type`.
- Do not export the internal code that helpers share, for example `toHexByte`. Write in its JSDoc that the package does not export it.
- Export a helper from `src/ui.ts` too when it does not use `figma` or the global types of Figma.
- A helper is an arrow function, a store is a class. `export { name }` at the end of the file.
- Names: `TName` for a type, `…Async` for a function that returns a promise.
  An adapter member that can be sync or async keeps its plain name: `read`, `write`.
- Export a type at its declaration: `export type TName = …`.
- Put a type that two or more files use in `<group>Types.ts`, for example `colorTypes.ts`.
- Keep the options type of a helper in the file of the helper. Put the options types of the storage in `storageTypes.ts`.
- Declare the options of a helper as an exported type `T<Helper>Options`, not inline. Leave out `Async`: `focusNodesAsync` has `TFocusNodesOptions`.
- Import a type of Figma from `@figma/plugin-typings/plugin-api-standalone` in a file that `src/ui.ts` exports. Use the global types in the other files.
- Derive a type from a type of Figma: `Pick`, an indexed access, `Extract`, `Parameters`. Do not copy its shape.
- Check a list of the values of a Figma union with `satisfies Record<TUnion, …>`. Then a new value of `@figma/plugin-typings` stops the build.
- Log an unexpected error as `console.log('Error in <name>() :', error)`. An expected refusal of Figma gets no log, by `docs/usage.md`.
- Check a node with `isNodeAlive` before the `try` of a helper. A deleted node is a normal case, so it gets no log.
- Report a failure of a store with `reportStorageError`. Its log line also has the kind of the failure.
- Guard each call of a function of the project, for example `onChange`. Its error goes to the log and does not stop the helper.
- The package knows nothing of a project that uses it. No names, paths or rules of a project in the code or the docs.
