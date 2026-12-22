# Language

These conventions apply to each JSDoc of the project, and to each file in `.claude` and `docs`.

The language is English in the style of ASD-STE100 (Simplified Technical English), with American spelling.
The American spelling also applies to each comment in the code.
Another language replaces English when `.claude/rules/exceptions.md` names it.
The messages of the commits and the pull requests are also in English. The limits of this file do not apply to them.

## Words

- Use one word for one concept. Do not use a synonym.
- Use a word in one part of speech and in one meaning: `close` is the verb, not "near".
- Use the words of the glossary of the project. It is the table in `.claude/references/glossary.md`, when the project has one.
- Use a technical name from the code or from the platform: a component, a type, a framework, an API.
- Use a technical verb when the platform defines the action: `render`, `import`, `throw`, `push`.

## Sentences

- Write one thought in a sentence, and one action in a sentence of an instruction.
- Write a maximum of 20 words in a sentence of an instruction, and 25 in a sentence of a description.
- Write a maximum of 2 sentences in an instruction, and 6 in a paragraph.

## Grammar

- Use only the simple tenses: present, past, future. Do not use the perfect or the progressive tenses.
- Do not use `would`, `could`, `should` or `might`.
- Start an instruction with an action verb in the imperative: `Use`, `Set`, `Add`, `Put`, `Remove`, `Do not`.
- Write the reason of an instruction as its second sentence, when a reason is necessary.
- Use the active voice. Use the passive voice only in a description, when the agent is not known.
- Use the articles (`the`, `a`) where the grammar permits them.
- Do not use a word that ends in `-ing` as a verb. A noun or a technical name can end in `-ing`: `padding`, `meaning`.

## Layout

- Write a description as a paragraph, and the instructions as a list.
- Number the items of a list only when the order matters. Use `-` for items in any order.
- Write a set of facts as a list when each fact stands alone. The limits of a description apply to each item.
- Write a warning before the instruction that it applies to. Start it with `Caution:` and write it as a command.
- Write a name from the code as code: `` `useSettings` ``, `` `src/utils` ``, `` `isOpen: true` ``.
