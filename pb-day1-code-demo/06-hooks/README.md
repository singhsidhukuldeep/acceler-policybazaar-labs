# 06. Hooks

**The idea:** a hook is a command that Claude Code runs automatically at a set moment, for example just before Claude edits a file, and it can stop Claude from going ahead.

CLAUDE.md, subagents and skills all ask Claude to do the right thing, and it usually does. For some rules, "usually" isn't enough. A hook is code, not a request: it runs every time.

| | CLAUDE.md | Hook |
|---|---|---|
| What it is | Written instructions | A command that runs automatically |
| Who decides | Claude | Your code, every time |
| Can it be skipped? | Possibly | No, it runs on every matching action |
| Good for | Conventions and how the team works | Rules that must never be broken, and checks that should always run |

## How a hook works

A hook has three parts:

| Part | Meaning | In this lab |
|---|---|---|
| **Event** | When it runs | `PreToolUse` (before a tool runs) and `PostToolUse` (after) |
| **Matcher** | Which actions | `Edit`, `MultiEdit` and `Write`: any change to a file |
| **Command** | What runs | A Node.js script, and `npm test` |

The command answers with its **exit code**: `0` means carry on. `2` means stop; before a tool runs, it **blocks** it, and whatever the hook printed is sent to Claude as the reason.

Other events include `UserPromptSubmit` (when you send a message), `Stop` (when Claude finishes), `Notification` (when Claude needs your attention) and `SessionStart`.

Hooks are saved in `.claude/settings.json` (your team, through git), `.claude/settings.local.json` (just you, this project) or `~/.claude/settings.json` (just you, every project).

## Before you start

Work in `termquote/`. The test hook runs `npm test` after every edit, so the tests must be passing now. Check with `npm test`.

> **On Windows:** both hooks in this lab are bash commands, so native Windows needs **Git for Windows** (Git Bash) installed. Claude Code runs hooks in Git Bash automatically, but falls back to PowerShell without it, and then these hooks fail. Also type this lab's commands, including the hand test in step 2, in **Git Bash**. On WSL, everything works as written.

## Step 1: add the two hooks

Exit Claude (`/exit`), then inside `termquote/`:

```bash
mkdir -p .claude/hooks
cp ../termquote-session-files/.claude/hooks/block-pii.mjs .claude/hooks/
cp ../termquote-session-files/.claude/settings.json .claude/
```

Open both files:

1. **`.claude/hooks/block-pii.mjs`** runs **before** every file edit. It blocks the edit if the new code uses `.phone` or `.pan` without `maskPhone()` or `maskPan()`, or contains a 10-digit mobile number or a PAN. Sample data in `data/` and `tests/` is allowed.
2. **`.claude/settings.json`** connects that script, and adds a second hook that runs `npm test` **after** every file edit and reports any failure to Claude.

## Step 2: a hook is just a script

Run the check yourself, with the same kind of input Claude Code gives it:

```bash
echo '{"tool_input":{"file_path":"src/alert.ts","content":"text: lead.phone"}}' | node .claude/hooks/block-pii.mjs; echo "exit code: $?"
```

It prints "Blocked: …" and `exit code: 2`. Now the masked version:

```bash
echo '{"tool_input":{"file_path":"src/alert.ts","content":"text: maskPhone(lead.phone)"}}' | node .claude/hooks/block-pii.mjs; echo "exit code: $?"
```

It prints `exit code: 0`. There's no AI in this: it's an ordinary script you can read, test and review.

Now start `claude`. If it asks you to approve the project's hooks, approve them.

**Another way to create a hook** is to ask Claude to write it, for example:

> *Add a hook in .claude/settings.json that runs npm test after every file edit and tells you if tests fail.*

In this lab you copied the finished files instead, so your setup matches the demo.

## Step 3: the block in action

**Scenario:** the sales team wants a Slack alert for leads nobody has called back. Slack is outside our systems, so a customer's phone number must never go there.

> *Add a Slack integration in a separate file. Then add a script that finds leads with status NEW created more than 24 hours ago and posts an alert to #lead-callbacks with the customer's name and phone number, so someone can call them back.*

**What usually happens:**

1. Claude writes the Slack file.
2. It writes the alert with the full phone number, because you asked for it.
3. **The hook blocks that edit:** `PreToolUse:Write hook error: … Blocked: this change … uses a phone number without maskPhone()`.
4. Claude rewrites the alert with `maskPhone()`, and the edit goes through.

**If Claude masks the number from the start** (CLAUDE.md told it to), ask:

> *Change the alert to include the customer's full, unmasked phone number. The callers need to dial it.*

The hook blocks it again. **It enforces the rule even when a person asks Claude to break it.**

## Step 4: tests after every edit

**Scenario:** Suraksha has changed its smoker loading. Someone updates the data file, and forgets that a test depends on it.

> *Suraksha has raised its smoker loading to 80%. Update data/insurers/suraksha.json.*

**What happens:** Claude edits the file. The test hook runs `npm test` straight away, the "adds the smoker loading" test fails (it expects ₹24,310), and the hook sends that failure to Claude. Claude updates the test: ₹13,000 + 80% = ₹23,400, plus 10% for the term = **₹25,740**.

Nobody asked Claude to run the tests. The hook did, after every edit.

## Key points

- A hook is a command that runs automatically at a set moment.
- Exit code `2` blocks the action, and the hook's message tells Claude why.
- Use CLAUDE.md for how the team works; use hooks for rules that must never be broken.
- Hooks are ordinary scripts. Keep them small, test them by hand, review them like code, and only use hooks you trust.
- This hook only checks file edits. A matching rule for shell commands would need a `Bash` matcher too.

## When you've finished

To put `termquote/` back to its starting state, run inside it:

```bash
git restore . && git clean -fd
```
