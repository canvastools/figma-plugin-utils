# Documentation of the code

How to write the JSDoc and the comments. The language conventions are in [`language.md`](../shared/language.md).
The place for the other knowledge of the project is in [`knowledge.md`](../shared/knowledge.md).
The file belongs to the project. Change a rule here when it does not fit, and do not write an exception for it.

The JSDoc is the documentation of the code. It goes into the `.d.ts` files, so the code that uses the package reads it.

## What gets a JSDoc

- Each exported helper, class and method.
- Each property of an options type. The type needs no JSDoc of its own.
- Write the JSDoc of a property with `/** */`. A comment with `/* */` does not go into the `.d.ts` files.

## Helper

The JSDoc of a helper has these sections, in this order. Only the description is always necessary.

1. The description: one or more paragraphs. It says what the helper gives and when to use it. It says why the helper works this way when a simpler way fails.
2. The instructions: a list. Each item says what to do or what not to do.
3. The examples: one `@example` for each instruction that says how to call the helper or how to read its result.

An instruction needs no example when it starts with `Do not`, or when its text shows the code.

- Write the safe answer of the helper in the description: `false`, `null` or an empty list.
- Start a paragraph with a bold sentence when the paragraph gives the main reason of the helper.
- Write the first sentence so that it explains the helper alone. A reader often sees only this sentence.
- Start the code of each example with a comment that names its case, when there are two or more.
- Write a general instruction on the helper. Write an instruction for one method or one property on that method or property.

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
- Do not write the type or a default value that the signature shows. The code gives them.
- Write a default that the signature does not show. Examples: a default of a destructured option, a default that the helper computes at run time.
- Set the default value in the parameters of the function.
- Write `@param` only when the name and the type do not explain the parameter.

## Comment in the code

- Write a comment for the reason of the code, not for the action of the code.
- Remove a comment that repeats the code.
