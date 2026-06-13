Youtube Playlist - https://www.youtube.com/playlist?list=PLEtjGa9VEukOjnHJOZFAN7YJ_d0QQCc2q



# Claude Code Skills — 4 Practical Examples

A small collection of **Claude Code Skills** that automate everyday developer
tasks. Each skill is a folder with a single `SKILL.md` file. Drop them into your
project's `.claude/skills/` directory (or your user-level `~/.claude/skills/`) and
Claude will use them automatically when your request matches their description.

> Built as a walkthrough for a YouTube tutorial — every skill follows the **same
> 4-step recipe**, so once you understand one, you can build any of them.

## The Skills

| Skill | What it does | Say something like |
|-------|--------------|--------------------|
| [`commit-message-writer`](./commit-message-writer/SKILL.md) | Reads your code changes and writes a clean, standardized git commit message. | *"write a commit message"* |
| [`code-reviewer`](./code-reviewer/SKILL.md) | Checks code for bugs, security issues, and style problems against a fixed set of team standards. | *"review my code"* |
| [`api-doc-generator`](./api-doc-generator/SKILL.md) | Turns a function or endpoint into clean documentation with parameters, returns, and examples. | *"document this function"* |
| [`test-case-generator`](./test-case-generator/SKILL.md) | Writes proper unit tests covering the happy path, edge cases, and error conditions. | *"write tests for this"* |

## The 4-Step Recipe

Every skill in this repo — and every skill you'll ever build — is made of the same
four ingredients:

1. **Make a folder** — named after the skill (e.g. `commit-message-writer/`).
2. **Write a `SKILL.md`** — a markdown file with YAML frontmatter.
3. **Give it a sharp `description`** — this is what tells Claude *when* to trigger
   the skill. List the exact phrases a user would say.
4. **Write clear steps** — numbered, concrete instructions Claude follows to do the
   job consistently every time.

### Anatomy of a SKILL.md

```markdown
---
name: skill-name
description: This skill should be used when the user asks to "...", "...".
version: 0.1.0
---

# Skill Title

## Overview
One or two sentences on what the skill does and when to use it.

## Steps
1. First do this.
2. Then do that.
3. Present the result to the user.
```

The `description` is the most important line: Claude reads it to decide whether the
skill applies to what you asked. Make it specific and include the trigger phrases.

## How to Use

1. Copy the skill folders into your project at `.claude/skills/`:

   ```
   your-project/
   └── .claude/
       └── skills/
           ├── commit-message-writer/SKILL.md
           ├── code-reviewer/SKILL.md
           ├── api-doc-generator/SKILL.md
           └── test-case-generator/SKILL.md
   ```

   Or install them globally for every project at `~/.claude/skills/`.

2. Open Claude Code in your project.

3. Just ask naturally — *"review my code"*, *"write a commit message"* — and the
   matching skill kicks in.

## Build Your Own

Want a fifth skill? Follow the recipe:

```bash
mkdir my-new-skill
# create my-new-skill/SKILL.md with frontmatter + steps
```

That's it. The pattern is the same every time.

## License

MIT — free to use, modify, and share.
