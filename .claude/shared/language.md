# Language

These conventions apply to each JSDoc of the project, and to each file in `.claude` and `docs`.

The language is English in the style of ASD-STE100 (Simplified Technical English), with American spelling.
The American spelling also applies to each comment in the code.
Another language replaces English when `.claude/rules/exceptions.md` names it.
The messages of the commits and the pull requests are also in English. The limits of this file do not apply to them.
The check of the documents, when the project has one, checks the rules that a script can decide.

## Words

- Use one word for one concept. Do not use a synonym.
- Use a word in one part of speech and in one meaning: `close` is the verb, not "near".
- Use the words of the glossary of the project. It is the table in `.claude/references/glossary.md`, when the project has one.
- Use a technical name when it is in one of these categories:
  - a name from the code: a component, a hook, a function, a class, a type, a property, a file;
  - a term of the platform: a language, a framework, a tool, a browser, an API.
- Use a technical verb when the platform defines the action: `render`, `import`, `export`, `return`, `throw`, `resolve`, `send`, `push`.

## Sentences

- Write a maximum of 20 words in a sentence of an instruction.
- Write a maximum of 25 words in a sentence of a description.
- Write one action in a sentence of an instruction.
- Write one thought in a sentence.
- Write a maximum of 2 sentences in an instruction.
- Write a maximum of 6 sentences in a paragraph.

## Grammar

- Use the simple tenses only: present, past, future.
- Do not use the perfect tenses or the progressive tenses.
- Do not use `would`, `could`, `should` or `might`.
- Start an instruction with an action verb in the imperative: `Use`, `Set`, `Add`, `Put`, `Remove`, `Do not`.
- Write the reason of an instruction as its second sentence, when a reason is necessary.
- Use the active voice in an instruction.
- Use the passive voice only in a description, and only when the agent is not known.
- Use the articles (`the`, `a`) where the grammar permits them.
- Do not use a word that ends in `-ing` as a verb. A noun or a technical name can end in `-ing`: `padding`, `meaning`.

## Layout

- Write a description as a paragraph.
- Write the instructions as a list. Each item starts with an action verb.
- Number the items of a list only when the order matters. Use `-` for items in any order.
- Write a set of facts as a list when each fact stands alone. The limits of a description apply to each item.
- Write a warning before the instruction that it applies to. Start it with `Caution:` and write it as a command.
- Write a complex list of values as a vertical list.
- Write a name from the code as code: `` `useSettings` ``, `` `src/utils` ``, `` `isOpen: true` ``.
