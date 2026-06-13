---
name: commit-message-writer
description: This skill should be used when the user asks to "write a commit message", "generate a commit message", "commit my changes", or wants a clean, standardized git commit message based on their staged or unstaged code changes.
version: 0.1.0
---

# Commit Message Writer

## Overview

This skill reads the user's code changes from git and writes a clean, standardized
commit message that follows the Conventional Commits format. Use it any time the
user wants a well-structured commit message instead of typing one by hand.

## Commit Message Format

Always follow the Conventional Commits standard:

```
<type>(<optional scope>): <short summary>

<optional body — what changed and why>

<optional footer — breaking changes, issue refs>
```

### Allowed types

- `feat` — a new feature
- `fix` — a bug fix
- `docs` — documentation only
- `style` — formatting, no code-meaning change
- `refactor` — code change that is neither a fix nor a feature
- `perf` — performance improvement
- `test` — adding or fixing tests
- `chore` — build, tooling, or dependency changes

## Rules

1. Summary line is **imperative mood** ("add", not "added" or "adds").
2. Keep the summary line **under 50 characters**.
3. Do not end the summary line with a period.
4. Wrap the body at **72 characters**.
5. Explain **what** and **why** in the body, not **how** — the diff shows how.
6. Use a scope only when it adds clarity (e.g. `feat(auth):`).

## Steps

1. Run `git diff --staged` to see staged changes. If nothing is staged, run
   `git diff` to read the unstaged changes instead.
2. If there are still no changes, tell the user there is nothing to commit and stop.
3. Read the diff and identify the primary purpose of the change. Pick the single
   best `type` from the list above.
4. Choose a scope only if one clearly applies (the module or area touched).
5. Write the imperative summary line, keeping it under 50 characters.
6. If the change is non-trivial, add a body explaining what changed and why.
7. Add a footer for breaking changes (`BREAKING CHANGE: ...`) or issue references
   (`Closes #123`) when relevant.
8. Present the finished message to the user. Offer to run
   `git commit -m "..."` for them if they want to commit it directly.

## Example Output

```
feat(auth): add password reset via email

Users can now request a reset link from the login screen.
The link expires after 30 minutes and is single-use.

Closes #214
```
