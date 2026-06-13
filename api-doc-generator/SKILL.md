---
name: api-doc-generator
description: This skill should be used when the user asks to "document this function", "generate API docs", "write docs for this code", or wants a function or endpoint turned into clean, formatted documentation with usage examples.
version: 0.1.0
---

# API Documentation Generator

## Overview

This skill takes a function, method, or API endpoint and turns it into clean,
consistent documentation — including a description, parameters, return value,
errors, and a working usage example. Use it whenever the user wants readable docs
generated from their code.

## Default Format

Unless the user asks for another format, produce **Markdown**. If the user
specifies a format (JSDoc, Google-style docstring, NumPy, OpenAPI, etc.), use that
one instead and keep the same information.

## What Every Doc Must Include

1. **Name & one-line summary** — what the function does, in plain language.
2. **Description** — a short paragraph on behavior and when to use it.
3. **Parameters** — name, type, whether required, and meaning of each.
4. **Returns** — type and description of the return value.
5. **Errors / Exceptions** — what it throws or how it fails, and when.
6. **Example** — a realistic, runnable usage example with expected output.

## Steps

1. Read the target function or endpoint the user points to.
2. Identify its signature: name, every parameter and type, the return type, and any
   thrown errors or error responses.
3. Infer behavior from the implementation — do not guess; if something is unclear,
   note it as a `TODO` for the user rather than inventing it.
4. Fill in each of the six required sections above.
5. Write a concrete example using realistic values, and show the expected result.
6. Match the requested output format (default Markdown). Keep types accurate to the
   source language.
7. Present the finished documentation. Offer to insert it above the function as a
   docstring/comment block if the user wants it in the file.

## Example Output (Markdown)

````markdown
### `calculateDiscount(price, percentage)`

Returns the final price after applying a percentage discount.

**Description**
Applies a percentage discount to a base price and returns the discounted amount,
rounded to two decimal places.

**Parameters**

| Name         | Type     | Required | Description                          |
|--------------|----------|----------|--------------------------------------|
| `price`      | `number` | Yes      | Original price, must be >= 0.        |
| `percentage` | `number` | Yes      | Discount percent, between 0 and 100. |

**Returns**
`number` — the final price after the discount, rounded to 2 decimals.

**Throws**
`RangeError` — if `percentage` is outside the 0–100 range.

**Example**
```js
calculateDiscount(100, 20); // => 80.00
```
````
