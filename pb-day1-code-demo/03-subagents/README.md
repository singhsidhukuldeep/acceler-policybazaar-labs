# 03. Subagents

**The idea:** a subagent is a helper Claude with its own instructions, its own limited set of tools and its own fresh context. Your main Claude hands it a job, and only its short answer comes back.

Two benefits:

1. **A clean main conversation.** The helper does the heavy reading in its own context, so yours stays small.
2. **Fresh eyes.** A reviewer that didn't write the code isn't biased by it.

A subagent is one Markdown file in `.claude/agents/` (shared with your team through git) or `~/.claude/agents/` (just you, every project):

| Part | What it does |
|---|---|
| `name` | What you call it |
| `description` | **When** to use it. Claude reads this to decide whether to hand a job over |
| `tools` | What it's allowed to do. `Read, Grep, Glob` means it can look but not change anything |
| `model` (optional) | Which model it runs on, for example `haiku`. Without it, it uses your conversation's model |
| The text below the header | Its instructions |

## Before you start

Work in `termquote/`, with `claude` started there. You need CLAUDE.md from lab 02. If you skipped lab 02, copy it in, then restart Claude:

```bash
ls CLAUDE.md || cp ../termquote-session-files/CLAUDE.md .
```

Dhruv from lab 02 is only needed for one optional step.

## Step 1: create the explorer

> *Create a project subagent at .claude/agents/code-explorer.md. It's a read-only explorer that answers "where is" and "how does" questions about this codebase, the insurer data in data/insurers/ and logs/quotes.log. It should search with Grep and Glob before reading anything, never read the whole log file, and never change files, so give it only the Read, Grep and Glob tools. It replies with a two or three sentence answer, plus the evidence: file paths with line numbers, or the exact log lines.*

Open `.claude/agents/code-explorer.md` and find each part from the table above.

**Then choose its model:**

> *Make the code-explorer agent always run on the Haiku model.*

Open the file again: it now has `model: haiku`. Searching doesn't need the most powerful model, and Haiku is faster and cheaper.

## Step 2: create the reviewer

> *Create a project subagent at .claude/agents/pii-reviewer.md. Its job is to review code for two kinds of problems. First, customer data leaks: a full phone number or PAN in a log line, error message, or API or MCP response. The project has maskPhone() and maskPan() in src/leads.ts for this. Second, premium mistakes: a premium that isn't yearly being shown as yearly, or money handled in decimal rupees instead of whole paise. It must never change files, so give it only the Read, Grep and Glob tools. For each finding, it should report the severity (High, Medium or Low), the file and line, what goes wrong with a concrete example, and a one-sentence fix.*

## Check that Claude can use them

1. Restart Claude (`/exit`, then `claude`). New subagents are picked up when a session starts.
2. Run `/context all` and find the **Custom Agents** section: both are listed. Only their short descriptions use context until they run.
3. Or ask:

   > *Which custom subagents can you use?*

(Older versions of Claude Code had an `/agents` menu for this. It has been removed.)

**If something went wrong,** copy the finished files instead, then restart Claude:

```bash
mkdir -p .claude && cp -R ../termquote-session-files/.claude/agents .claude/
```

## Step 3: use the explorer

**Scenario:** a customer, lead L-1042, calls support: "Why didn't Kavach show up in my quotes?" Someone has to dig through the logs to find out.

1. Run `/context` and note **Messages**.
2. Ask:

   > *Use the code-explorer agent to find out why lead L-1042 got no quote from Kavach.*

   Claude may run the helper in the background: you'll see "Backgrounded agent", and the answer arrives a little later as a message.
3. **Expected answer:** the customer is 48 and wants a 30-year term, so they'd be 78 when the policy ends. Kavach's limit is 75. The evidence is line 2589 of `logs/quotes.log`.
4. Run `/context` again. Messages has grown only by the short answer. The searching happened in the helper's context.

**A business question:**

> *Use the code-explorer agent to find which insurer turns away the most customers in logs/quotes.log, and why.*

**Expected:** Kavach, 107 times, always because of its age-at-maturity limit of 75. Nivaran turns away 81 and Suraksha 49.

## Step 4: use the reviewer

**Scenario:** before this code goes live, a second person should check it for two things that would get the company in trouble: a customer's phone number leaking into logs, and a customer being shown the wrong price.

> *Use the pii-reviewer agent to review src/.*

**Expected:** three problems.

| Severity | Where | Problem |
|---|---|---|
| High | `src/insurers/nivaran.ts` | A monthly price is shown as yearly, so Nivaran looks 12 times cheaper than it is: ₹1,199 a year for ₹1 crore |
| High | `src/leads.ts` | `findLead()` logs the customer's full phone number |
| Medium | `src/insurers/kavach.ts` | Money maths in decimal rupees instead of whole paise |

All 10 tests pass with these bugs in place. The reviewer caught what the tests don't check. `logs/quotes.log` already contains 292 full phone numbers from the second bug.

**Don't fix them yet.** Step 7 does.

**Optional:** if you kept Dhruv from lab 02:

> *Use the pii-reviewer agent to review src/insurers/dhruv.ts.*

## Step 5 (optional): without naming the helper

> *Why did lead L-1042 get no quote from Kavach? Check the logs.*

Claude may hand this to code-explorer by itself, because the request matches its description. It isn't guaranteed.

## Step 6 (optional): helpers in parallel

> *Use three code-explorer agents in parallel, one per insurer, to explain how each one prices smokers.*

**Expected:** Suraksha adds 70%, Kavach adds 65%, and Nivaran multiplies by 165%, which is the same as adding 65%.

## Step 7: fix everything, then recheck

**Scenario:** the reviewer found three problems. Claude fixes them, proves each fix with a test, then the reviewer checks again.

Paste this as one prompt:

> *The pii-reviewer agent found three problems in src/. Fix all three, following the house rules in CLAUDE.md:*
>
> *1. src/insurers/nivaran.ts passes Nivaran's monthly premium through as yearly. Convert it to a yearly premium inside the adapter.*
> *2. src/leads.ts logs the customer's full phone number in findLead(). Log it masked with maskPhone() instead.*
> *3. src/insurers/kavach.ts does its premium maths in decimal rupees with parseFloat. Rewrite it to work in whole paise, using the helpers in src/money.ts.*
>
> *For each fix, add a test that would have caught the bug. Then run npm test and npm run typecheck. Then show me npm run quote -- --age 32 --cover 1cr --term 30 and npm run quote -- --lead L-1042, with a short before-and-after comparison of the prices.*
>
> *Finally, use the pii-reviewer agent to review src/ again, and tell me whether anything is left.*

**Expected:**

| Check | Before | After |
|---|---|---|
| Nivaran, age 32, ₹1 crore, 30 years | ₹1,199 a year, ranked first | **₹14,388** |
| Cheapest for that customer | Nivaran (wrongly) | **Kavach, ₹13,888** |
| Lead L-1042, Nivaran | ₹3,311, ranked first | **₹39,732**, behind Suraksha at ₹39,600 |
| Log line for a lead lookup | `phone=9000001042` | `phone=******1042` |
| Kavach price | ₹13,888 | ₹13,888, now worked out in paise |
| Second review | three findings | nothing left |

If you kept Dhruv, it also appears, at ₹14,520.

**Keep the fixes.** Later labs use the corrected prices.

## Key points

- A subagent is a Markdown file in `.claude/agents/`. Commit it so your team shares it.
- Create one by asking Claude, or by writing the file yourself.
- The description decides when it's used. Give it only the tools it needs.
- Use subagents for jobs that read a lot but report a little, and for a second opinion.

Next: [04. Skills](../04-skills/).
