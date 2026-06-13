# Examples — Demo File for the Skills

This folder holds a tiny sample file, [`discount.js`](./discount.js), that you can
use to demo all four skills **live on camera**. It has no docs and no tests yet —
that's intentional, so you can generate them in front of your audience.

## What's in `discount.js`

- `calculateDiscount(price, percentage)` — applies a percentage discount to one price.
- `applyCartDiscount(cart, percentage)` — applies a discount to every item in a cart.

Small enough to fit on one screen, real enough to feel useful.

## How to Demo Each Skill (suggested script)

Run Claude Code inside this repo, then go skill by skill:

### 1. Test Case Generator
> **You say:** "Write unit tests for `calculateDiscount` in examples/discount.js"

**Point out to your audience:** Claude doesn't just test the happy path — it adds
the edge cases (0%, 100%, negative, over 100) that people forget. That's the value:
the skill *remembers the boundaries for you*.

### 2. API Documentation Generator
> **You say:** "Document the functions in examples/discount.js"

**Point out:** It reads the actual code and produces consistent docs — parameters,
return type, errors, and a runnable example — in the same format every time.

### 3. Code Reviewer
> **You say:** "Review examples/discount.js for bugs and issues"

**Point out:** It checks the same categories every time (bugs, security,
readability, style) without you retyping the rules. Mention that `applyCartDiscount`
has no input validation — a great moment to show the reviewer catching something.

### 4. Commit Message Writer
> **You say:** "Write a commit message for my changes"
> *(after staging the new tests/docs with `git add .`)*

**Point out:** It reads your real diff and produces a clean Conventional Commit —
no more vague "update stuff" messages.

## The One Sentence to Repeat for Your Audience

> "I write the instructions **once** inside a SKILL.md, and now Claude does the job
> the **same way every time** — without me retyping anything."

That sentence is the whole point of skills. Say it after each demo and it'll stick.

## Quick Tips for Filming

- **Show the SKILL.md first, then the result.** Audience sees the "recipe," then the
  "dish." It makes the cause-and-effect obvious.
- **Trigger by talking naturally.** Don't type a command — just ask, and let the
  skill fire on its own. That's the magic moment to highlight.
- **Keep the demo file visible.** Split-screen the code and Claude's output so
  viewers can compare.
- **Do the skills in this order** (tests → docs → review → commit). It tells a
  story: build it, document it, check it, ship it.
