# Code style

How to write code that a person understands on the first read.
The file belongs to the project. Change a rule here when it does not fit, and do not write an exception for it.
The formatter and the linter of the project decide the form, and this file decides the rest. The comments are in [`documentation.md`](documentation.md).

## Clear before short

- Select the code that is easier to read, also when it is longer. Do not use a trick that needs an explanation.
- Write one step in one line. Give a name to a result in the middle of a long expression.
- Do not put a ternary into another ternary. Use `if` or a separate function.

## Names

- Name a thing by its meaning in the project, not by its type: `unpaidOrders`, not `list`.
- Write full words. Use a short form only when it is common: `id`, `url`.
- Start the name of a boolean, and of a function that answers a question, with `is`, `has` or `can`. Do not put "not" into the name.
- Start the name of a function with its action: `saveCart`, `createLogger`.
- Use `to` for a function that changes the form of a value: `toFileName`.
- Give a name to a number or a text with a special meaning: `MAX_RETRIES`, not `3`.
- Keep the name of an export and of a public option of the released package, for example `midpoint` and `select`. A new name breaks the projects.

## Functions

- Give one task to one function. Divide it when its parts need titles.
- Return early for the special cases.
- Use an object for the parameters when there are more than three, or when a call has a bare `true`.
- Do not change a parameter. Return a new value.
- Keep a calculation apart from an action such as a request or a write to a storage.

## Repetition

- Keep a rule of the product in one place from the start: a price, a limit, an access check. Two copies of it disagree with no error.
- Repeat other code that only looks equal. Make a shared function at the third copy, when all the copies change together.
- Do not add a parameter, a setting or a layer for a need that does not exist yet.

## Data and state

- Put a type next to the code that owns the data. Import a type of a library, do not copy it.
- Keep the state of a module in the module. Other code calls its functions and does not read its variables.
- Keep the entry file thin. It connects the modules and has no logic of its own.

## Types and errors

- Describe the data with exact types. Do not turn off a check of the types to hide an error.
- Do not catch an error without an action. Handle it, or let it go to the caller.

## A change

- Follow the style of the file that you change. Tell the user when it breaks this file.
- Change only the code that the task needs. Propose other improvements separately.
- Remove the code that the change makes useless. Do not leave code in a comment.
- Search for a function that does the same before you write a new one.
- Ask the user before you add a dependency.
