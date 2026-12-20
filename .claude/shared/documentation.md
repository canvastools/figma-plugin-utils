# Documentation of the code

How to write the JSDoc and the comments. The language conventions are in [`language.md`](language.md).
The place for the other knowledge of the project is in [`knowledge.md`](knowledge.md).

The JSDoc is the documentation of the code. An editor shows it on each use, so the reader gets it at the point of use.

## What gets a JSDoc

- Each exported component, hook, function and class.
- Each property of a type that the name and the type do not explain.
- A type of properties needs no JSDoc of its own. The JSDoc is on each property.

## An export

The JSDoc of an export has these sections, in this order. Only the description is always necessary.

1. The description: one paragraph. It says what the export gives and when to use it. It says why the code works this way when a simpler way fails.
2. The instructions: a list. Each item says what to do or what not to do.
3. The examples: one `@example` for each instruction that says how to call the export or how to read its result.

An instruction needs no example when it starts with `Do not`, or when its text shows the code.

- Write the first sentence so that it explains the export alone. A reader often sees only this sentence.
- Start the code of each example with a comment that names its case, when there are two or more.
- Write a general instruction on the export. Write an instruction for one method or one property on that method or property.

```ts
/**
 * The price of a cart with its discounts, or `null` when the cart is empty.
 *
 * - Read `null` as a normal answer. A new visitor has no cart.
 * - Do not add the tax to the result. The price has it.
 *
 * @example
 * const price = getCartPrice(cart)
 * if (price === null) showEmptyCart()
 */
```

## Property and parameter

- Write one or two description sentences for a property.
- Do not write the type or the default value. The code gives them.
- Write `@param` only when the name and the type do not explain the parameter.

## Comment in the code

- Write a comment for the reason of the code, not for the action of the code.
- Remove a comment that repeats the code.
