---
name: test-case-generator
description: This skill should be used when the user asks to "write tests", "generate unit tests", "add test cases", or wants proper unit tests for a function covering normal cases, edge cases, and error conditions.
version: 0.1.0
---

# Test Case Generator

## Overview

This skill takes a function and writes proper unit tests for it — covering the
normal ("happy path") cases plus the tricky edge cases that are easy to forget.
Use it whenever the user wants test coverage generated for their code.

## Test Categories to Cover

For every function, generate tests across all of these categories:

1. **Happy path** — typical, valid inputs that should succeed.
2. **Boundary values** — zero, one, empty string, empty array, min/max limits.
3. **Edge cases** — `null`, `undefined`, negative numbers, very large inputs,
   special characters, duplicates.
4. **Error cases** — invalid input that should throw or return an error.
5. **Idempotency / side effects** — when relevant, verify state changes or that
   calling twice behaves correctly.

## Steps

1. Read the target function and understand its inputs, outputs, and error behavior.
2. Detect the project's test framework (check for Jest, Vitest, Mocha, pytest,
   JUnit, etc. in config or existing test files). Match the existing style. If none
   exists, pick the standard framework for the language and say which you chose.
3. List the cases to cover across the five categories above before writing code.
4. Write one clear, isolated test per case. Each test must:
   - Have a descriptive name stating the scenario and expected result.
   - Follow **Arrange / Act / Assert** structure.
   - Assert on a single behavior.
   - Be independent — no shared mutable state between tests.
5. Mock external dependencies (network, filesystem, time, randomness) so tests are
   deterministic.
6. Group related tests in a `describe` / class block named after the function.
7. Present the test file. Offer to save it following the project's naming
   convention (e.g. `foo.test.js`, `test_foo.py`).

## Example Output (Jest)

```js
describe("calculateDiscount", () => {
  // Happy path
  it("applies a 20% discount to a valid price", () => {
    expect(calculateDiscount(100, 20)).toBe(80);
  });

  // Boundary
  it("returns the full price when discount is 0%", () => {
    expect(calculateDiscount(50, 0)).toBe(50);
  });

  it("returns 0 when discount is 100%", () => {
    expect(calculateDiscount(50, 100)).toBe(0);
  });

  // Error case
  it("throws RangeError when percentage is above 100", () => {
    expect(() => calculateDiscount(50, 150)).toThrow(RangeError);
  });

  // Edge case
  it("throws RangeError when percentage is negative", () => {
    expect(() => calculateDiscount(50, -10)).toThrow(RangeError);
  });
});
```
