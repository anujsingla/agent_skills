---
name: code-reviewer
description: This skill should be used when the user asks to "review my code", "check this for bugs", "do a code review", or wants their code checked for bugs, security issues, and team style-guide violations before committing or opening a pull request.
version: 0.1.0
---

# Code Reviewer

## Overview

This skill reviews code for bugs, security issues, and style problems following a
consistent set of team standards — so the user never has to retype review
instructions. Use it when the user wants feedback on code quality before they
commit or open a pull request.

## Review Standards

Check every reviewed file against these categories, in order of priority.

### 1. Correctness & Bugs (highest priority)

- Off-by-one errors, wrong comparison operators, inverted conditions.
- Unhandled `null` / `undefined` / empty-collection cases.
- Incorrect error handling — swallowed exceptions, missing `try/catch`.
- Race conditions and unawaited async calls.
- Resource leaks — unclosed files, connections, or streams.

### 2. Security

- Unvalidated or unsanitized user input.
- SQL/command/HTML injection risks.
- Hardcoded secrets, API keys, or passwords.
- Sensitive data written to logs.
- Missing authentication or authorization checks.

### 3. Readability & Maintainability

- Unclear names; functions doing too many things.
- Duplicated logic that should be extracted.
- Dead code, commented-out code, leftover debug prints.
- Missing or misleading comments on non-obvious logic.

### 4. Team Style

- Consistent naming convention (camelCase / snake_case) for the language.
- Consistent indentation and formatting.
- No magic numbers — use named constants.

## Steps

1. Determine what to review. If the user names files, review those. Otherwise run
   `git diff` (or `git diff --staged`) to review the current changes.
2. Read each relevant file or hunk in full before commenting.
3. Walk through the four categories above for each file.
4. For every issue found, report it as a single finding with:
   - **File and line** — `path/to/file.js:42`
   - **Severity** — Critical / High / Medium / Low
   - **Problem** — one sentence describing what is wrong.
   - **Fix** — a concrete suggested change or code snippet.
5. Sort findings by severity, most serious first.
6. End with a short summary: total issues by severity and an overall verdict
   (Approve / Approve with changes / Request changes).
7. If no issues are found, say so clearly and approve.

## Output Format

```
## Code Review

### 🔴 Critical
- `auth/login.js:31` — Password compared with `==`, allowing type coercion bypass.
  Fix: use a constant-time comparison such as `crypto.timingSafeEqual`.

### 🟡 Medium
- `utils/parse.js:12` — Magic number `86400`; extract to `SECONDS_PER_DAY`.

### Summary
1 Critical, 1 Medium. Verdict: Request changes.
```
