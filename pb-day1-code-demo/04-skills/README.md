# 04. Skills

**The idea:** a skill is a written playbook for one kind of task. Claude keeps only its one-line description in mind, and reads the full playbook only when a task needs it.

Every team has jobs it repeats with the same steps: onboarding an insurer, preparing a release, writing an incident report. A skill makes Claude follow those steps, and their checks, every time.

**CLAUDE.md, skill or subagent?**

| | CLAUDE.md | Skill | Subagent |
|---|---|---|---|
| What it is | The project's rules | A playbook for one kind of task | A separate helper |
| When it's loaded | In full, in every session | Description always; full text only when needed | Description always; runs only when given a job |
| Who does the work | Claude | Claude, in your conversation | The helper, in its own context |
| Example | "Money is whole paise" | "How to add an insurer, step by step" | "Review src/ for leaks" |

If a section of CLAUDE.md is turning into a long how-to, move it into a skill.

A skill is a folder with a `SKILL.md` file, in `.claude/skills/` (shared with your team through git) or `~/.claude/skills/` (just you, every project):

| Part | What it does |
|---|---|
| Folder name, e.g. `add-insurer` | The skill's name. You can also run it as a command: `/add-insurer` |
| `name` | Same as the folder name |
| `description` | **When** to use it. Claude reads this to decide whether the skill fits the task |
| The text below the header | The playbook: numbered steps, checks, and what to report |

## Before you start

Work in `termquote/`, with `claude` started there. You need CLAUDE.md and the subagents from labs 02 and 03. If you skipped them, copy them in, then restart Claude:

```bash
ls CLAUDE.md || cp ../termquote-session-files/CLAUDE.md .
mkdir -p .claude && cp -Rn ../termquote-session-files/.claude/agents .claude/
```

## Step 1: create the skill

> *Create a project skill at .claude/skills/add-insurer/SKILL.md for adding a new insurer to this quote engine. Its description should say to use it when asked to add, integrate or onboard an insurer. The steps: 1) Read the insurer's sample in data/insurers/<id>.json and note how rates are given, how often the premium is paid, the loadings and the eligibility limits. 2) Write src/insurers/<id>.ts following src/insurers/suraksha.ts, working in whole paise and converting the premium to yearly (half-yearly ×2, quarterly ×4, monthly ×12). 3) Register it in src/insurers/index.ts. 4) Add tests in tests/insurers.test.ts: price a 32-year-old non-smoker, ₹1 crore cover, 30-year term, worked out by hand in a comment, plus one rejection test. 5) Run npm test and npm run typecheck, then run npm run quote -- --age 32 --cover 1cr --term 30 and check the new price is believable, between ₹12,000 and ₹17,000 a year. Finish by showing the quote output and the hand-worked premium.*

Open `.claude/skills/add-insurer/SKILL.md` and find each part from the table above. Notice that it's plain English, and that its last steps are checks that prove the job is done.

**If something went wrong,** copy the finished skill instead:

```bash
mkdir -p .claude && cp -R ../termquote-session-files/.claude/skills .claude/
```

## Check that Claude can use it

1. Restart Claude (`/exit`, then `claude`).
2. Type `/skills`: `add-insurer` is listed, at a small token cost, because only its description is loaded.

## Step 2: use it without naming it

**Scenario:** the business has signed a new insurer, Amrit Life. Their sample API response has just arrived. Onboard them.

> *Add Amrit Life as an insurer.*

You don't mention the skill. Claude matches the request to the skill's description and follows the playbook.

**Expected:**

- A new file, `src/insurers/amrit.ts`, registered in `index.ts`
- **₹14,520 a year** for age 32, non-smoker, ₹1 crore, 30 years. Amrit charges ₹330 per ₹10 lakh **per quarter**: ₹3,300 a quarter × 4 = ₹13,200, plus 10% for the term
- Tests for that price and a rejection. Amrit won't cover anyone older than 55 at entry, or older than 75 when the policy ends
- Tests, type check and a price check, all run without you asking

The quote for age 32, ₹1 crore, 30 years now lists up to five insurers: Kavach ₹13,888, Suraksha ₹14,300, Nivaran ₹14,388, then Dhruv and Amrit at ₹14,520 each. (Without lab 03's fixes, Nivaran still shows ₹1,199. Without Dhruv, there are four.)

## Step 3: it can also be run by name

Type `/add` and see `/add-insurer` in the suggestions, then press Esc. Don't run it: Amrit is already added.

The description lets Claude choose the skill by itself; the `/` command lets you choose it on purpose. Both run the same playbook.

## Key points

- A skill is a folder with a `SKILL.md`. Put it in `.claude/skills/` and commit it.
- Create one by asking Claude, or write it yourself in plain English.
- The description decides when it's used.
- Only the description costs context until the skill runs.
- End every skill with checks that prove the job is done.

Next: [05. MCP](../05-mcp/).
