# Glossary

Use one word for one concept. Use these words in the code, the comments, the JSDoc and the docs.
Do not use a word of the last column in a text. The review of the plugin `frontend-rulekeeper` reads this table and checks it.

The shared rules and the headings of `.claude` use "project" also for this repository.

- Add a word when the project uses two words for one concept.
- Add a word that has a special meaning in the project.
- Put the words to replace in the last column, with a comma between them.

| Word         | Meaning                                                                     | Do not use                           |
| ------------ | --------------------------------------------------------------------------- | ------------------------------------ |
| project      | A plugin or a widget that uses the package.                                 | consumer, client                     |
| helper       | A function of the package that answers one question or does one action.     |                                      |
| store        | A class that keeps data in a storage of Figma, for example `ClientStorage`. |                                      |
| walk         | To visit the nodes of a tree in order. Also the name of one such visit.     |                                      |
| deleted node | A node that does not exist now. A read of its properties throws.            | dead node, dead handle, removed node |
