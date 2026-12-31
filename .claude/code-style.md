# Code style

How to write code that a person understands on the first read.
The formatter and the linter of the project decide the form of the code. These rules decide the rest.

## 1. Think before you code

**Do not assume. Do not hide a doubt. Show the tradeoffs.**

- Ask about each thing that is not clear. Start the code only when no question is open.
- Show each interpretation when the task has more than one. Do not select one for the user.
- Name a simpler solution when it exists, also when the user asked for a different one.
- Search for a function that does the same before you write a new one.
- Ask the user before you add a dependency.

The test: the user learns about each important choice before the code, not from the code.

## 2. Simplicity first

**Write the minimum code that solves the problem. Write nothing for a future need.**

- Do not add a feature that the user did not ask for.
- Do not add a parameter, a setting or a layer for a need that does not exist yet.
- Do not handle an error that cannot occur.
- Keep a rule of the product in one place from the start: a price, a limit, an access check. Two copies of it disagree with no error.
- Repeat other code that only looks equal. Make a shared function at the third copy, when all the copies change together.
- Write your new code again when a much smaller solution does the same.

The test: a senior engineer does not call the code too complex.

## 3. Clear before short

**The minimum is the number of ideas, not the number of lines.**

Select the code that is easier to read, also when it is longer:

- Do not use a trick that needs an explanation.
- Write one step in one line. Give a name to a result in the middle of a long expression.
- Do not put a ternary into another ternary. Use `if` or a separate function.

Names:

- Name a thing by its meaning in the project, not by its type: `unpaidOrders`, not `list`.
- Write full words. Use a short form only when it is common: `id`, `url`.
- Start the name of a boolean, and of a function that answers a question, with `is`, `has` or `can`. Do not put "not" into the name.
- Start the name of a function with its action: `saveCart`, `createLogger`.
- Use `to` for a function that changes the form of a value: `toFileName`.
- Give a name to a number or a text with a special meaning: `MAX_RETRIES`, not `3`.

Functions:

- Give one task to one function. Divide it when its parts need titles, also when each part has only one use.
- Return early for the special cases.
- Use an object for the parameters when there are more than three, or when a call has a bare `true`.
- Do not change a parameter, for example settings or a list. Return a new value.
- A function can write to an object that it gets for this purpose, for example the shared state of a run.
- Keep a calculation apart from an action such as a request or a write to a storage.

Data and state:

- Put a type next to the code that owns the data. Import a type of a library, do not copy it.
- Keep the state of a module in the module. Other code calls its functions and does not read its variables.
- Keep the entry file thin. It connects the modules and has no logic of its own.

Types and errors:

- Describe the data with exact types. Do not turn off a check of the types to hide an error.
- Do not catch an error without an action. Let it go to the caller.

The test: a person who sees the code for the first time explains it without a question.

## 4. Small changes

**Change only what the task needs. Clean up only after yourself.**

When you change code that exists:

- Do not improve the code, the comments or the format near your change. Propose it separately.
- Do not refactor old code that works, unless the user asks for it.
- Follow the style of the file, also when it breaks these rules. Tell the user when it does.
- Name old code that nobody uses, but do not delete it without a request.

When your change makes code useless:

- Remove the imports, the variables and the functions that only your change made useless.
- Do not leave code in a comment.

The test: each changed line comes from the request of the user, or from a rule of the project or `workflow.md`. Examples are a test and a line in the changelog.

## 5. Work to a goal

**Write how to check the result. Run the check before you call the work complete.**

Change the task into a goal that you can check:

- "Add validation" → "Write tests for wrong input, then make them pass".
- "Fix the bug" → "Write a test that shows the bug, then make it pass".
- "Refactor X" → "Make sure that the tests pass before and after".

Write a short plan for a task with more than one step:

```
1. [Step] → check: [how]
2. [Step] → check: [how]
3. [Step] → check: [how]
```

The test: the goal says when the work is complete. "Make it work" does not say it.
