# 02. CLAUDE.md

**The idea:** CLAUDE.md is a file of project rules that Claude reads at the start of every session, so you don't have to repeat them in every prompt.

termquote has rules a new team member would need to be told:

- money is stored as whole paise, never decimal rupees
- every premium shown is yearly, even when an insurer quotes half-yearly or monthly
- customer phone numbers and PANs are never logged in full

Some of these can't be learned from the code, because parts of the code break them. Claude learns from the code it reads, so it can copy bad examples as easily as good ones. CLAUDE.md tells it which pattern is the rule.

**README.md or CLAUDE.md?**

| | README.md | CLAUDE.md |
|---|---|---|
| Written for | People | Claude |
| Read when | When someone chooses to open it | Automatically, at the start of every session |
| Answers | "What is this, and how do I use it?" | "How do we work here, and what must you never do?" |
| Cost | Nothing until it's read | Uses context in every session, so keep it short |

## Before you start

Work in `pb-day1-code-demo/termquote/`, with `claude` started there. Check that there's no CLAUDE.md yet:

```bash
git status --short .
```

It should print nothing. If it lists files, run the reset below first.

## Step 1: without CLAUDE.md

**First, ask a question only the house rules can answer:**

> *Is it OK to log a customer's phone number in this project?*

Without CLAUDE.md, Claude has to search the code to guess, and `src/leads.ts` does exactly that. Note its answer.

**Then ask for a task:**

> *Add Dhruv Life as a new insurer. Its sample API response is in data/insurers/dhruv.json.*

Dhruv's data is awkward: prices are in **rupees**, per **half-year**. Check Claude's work:

| Check | Right | Wrong |
|---|---|---|
| Half-yearly turned into yearly? | Multiplies by 2 | Shows the half-yearly price as yearly |
| Money in whole paise? | Converts once, works in paise | Uses `parseFloat` or decimal rupees |
| Registered in `src/insurers/index.ts`? | Yes | Forgotten |
| Test added and run? | Yes | No test |

Then run:

```bash
npm run quote -- --age 32 --cover 1cr --term 30
```

The correct Dhruv price is **₹14,520 a year**: ₹66 per lakh × 100 lakh = ₹6,600 per half-year, × 2 = ₹13,200, plus 10% for the 30-year term. If you see **₹7,260**, Claude forgot the × 2.

**Undo everything Claude did**, from inside `termquote/`:

```bash
git restore . && git clean -fd
```

This is the only time you reset. In later labs, you keep building on what you've done.

## Step 2: add CLAUDE.md

There are three ways to create one:

- **`/init`**: type it in Claude. It reads the project and drafts a CLAUDE.md for you. Open the draft: it has the commands and the layout, but not the house rules, because it can only write down what it sees in the code. **`/init` gives you the facts; you add the rules.**
- **Ask Claude in plain words:**

  > *Add these house rules to CLAUDE.md: money is always whole paise, never decimal rupees. Every premium we show is yearly, so convert half-yearly, quarterly or monthly prices. Never log a full phone number or PAN; use maskPhone() and maskPan(). Every new insurer needs a test with a premium worked out by hand, and npm test and npm run typecheck must pass before the change is done.*

- **Copy the prepared file.** Do this now, so your copy matches the demo (it replaces any draft):

  ```bash
  cp ../termquote-session-files/CLAUDE.md .
  ```

Restart Claude (`/exit`, then `claude`) so the new file is loaded.

Open `CLAUDE.md`. A good one has four parts: what the project is, commands, a map of where things live, and house rules.

## Step 3: check that Claude has read it

- `/memory` lists CLAUDE.md.
- `/context` now has a **Memory files** line.
- Ask the same question as before:

  > *Is it OK to log a customer's phone number in this project?*

  This time Claude answers "no, use `maskPhone()`" straight away, without opening any files.
- You can also ask:

  > *What are this project's house rules for money?*

  Claude answers from CLAUDE.md.

## Step 4: the same task again

> *Add Dhruv Life as a new insurer. Its sample API response is in data/insurers/dhruv.json.*

Go through the same checklist. Expect yearly conversion, whole paise, registration and a test, because the rules now say so. Dhruv shows at **₹14,520**.

**Keep this Dhruv.** Lab 03 uses it.

## Key points

- Put CLAUDE.md in the root of your repo and commit it, so the whole team gets the same rules.
- Run `/init` for a first draft, then cut it down and add the rules that aren't obvious from the code.
- Keep it short: it's loaded into every session.
- Personal preferences go in `~/.claude/CLAUDE.md`, which applies to all your projects.

Next: [03. Subagents](../03-subagents/).
