# termquote: presenter notes

These are your notes for the session. Follow them from top to bottom.

- The app you demo on is **`../termquote/`**. Always run `claude` from inside that folder.
- This folder, **`termquote-session-files/`**, holds finished copies of every file you add during the session. They sit outside the app so Claude can't see them until you copy them in. Use them as references and fallbacks.

Files starting with a dot are hidden in Finder. Press Cmd+Shift+. to show them.

## The files and folders you'll explain

### The app (`termquote/`, there from the start)

| Path | What it is | Used in |
|---|---|---|
| `README.md` | What the app does and how to run it | Opening |
| `package.json` | The commands: `quote`, `test`, `typecheck`, `mcp` | Opening |
| `src/cli.ts` | The `npm run quote` command | Opening |
| `src/types.ts` | The shapes of the data: Profile, Quote, InsurerAdapter | Opening |
| `src/quoteService.ts` | Asks every insurer for a price and ranks them, cheapest first | Opening, topic 1 |
| `src/insurers/index.ts` | The list of insurers that get asked | Topics 2, 4 |
| `src/insurers/suraksha.ts` | The clean example insurer that Claude copies | Topics 2, 4 |
| `src/insurers/kavach.ts` | Insurer with a planted bug: maths in decimal rupees | Topic 3 |
| `src/insurers/nivaran.ts` | Insurer with a planted bug: monthly price shown as yearly | Topic 3 |
| `src/leads.ts` | Customer leads, plus `maskPhone()` and `maskPan()`. Planted bug: logs full phone numbers | Topics 3, 6 |
| `src/money.ts` | Paise helpers and ₹ formatting | Topic 2 |
| `src/log.ts` | Writes log lines (to stderr, so they don't disturb the MCP server) | Topic 5 |
| `src/mcp-server.ts` | The app as two MCP tools: `get_quotes` and `find_lead` | Topic 5 |
| `data/insurers/suraksha.json`, `kavach.json`, `nivaran.json` | Sample price lists from the three connected insurers | Topic 1 |
| `data/insurers/dhruv.json` | Sample from an insurer with no code yet: half-yearly prices | Topic 2 |
| `data/insurers/amrit.json` | Sample from another insurer with no code yet: quarterly prices | Topic 4 |
| `data/leads.json` | 20 made-up customers | Topics 5, 6 |
| `logs/quotes.log` | 3,000 lines of logs from the quote service | Topics 1, 3 |
| `tests/` | The tests. They pass even with the planted bugs | Topics 2, 3 |
| `tsconfig.json`, `package-lock.json`, `.gitignore`, `node_modules/` | Setup files. No need to explain | — |

### The Claude Code files (added during the session)

| File here | Goes to | Topic | What it is |
|---|---|---|---|
| `CLAUDE.md` | `termquote/CLAUDE.md` | 2 | The project's house rules |
| `.claude/agents/code-explorer.md` | `termquote/.claude/agents/` | 3 | Read-only helper that searches code and logs |
| `.claude/agents/pii-reviewer.md` | `termquote/.claude/agents/` | 3 | Read-only helper that reviews for leaks and wrong prices |
| `.claude/skills/add-insurer/SKILL.md` | `termquote/.claude/skills/add-insurer/` | 4 | The playbook for onboarding an insurer |
| `.mcp.json` | `termquote/.mcp.json` | 5 | Connects the app's MCP server. Normally written by `claude mcp add` |
| `.claude/settings.json` | `termquote/.claude/settings.json` | 6 | Switches on the two hooks |
| `.claude/hooks/block-pii.mjs` | `termquote/.claude/hooks/` | 6 | The check that blocks unmasked phone numbers and PANs |
| `README.md` | stays here | — | These notes |

In topics 2, 3 and 4 you create the file live by asking Claude. The copies here are what a good result looks like, and your fallback if the live step goes wrong. In topics 5 and 6 you add the files with a command.

## Resetting with git: when to, and when not to

**The rule:** every topic builds on the one before, so **during the session you never reset, except once**, in topic 2 after the first Dhruv attempt.

| When | Reset? | Why |
|---|---|---|
| Before the session | **Yes** | Start from the clean app |
| Topic 2, after step 1 | **Yes**, the only reset on stage | Throws away the first Dhruv attempt. Safe, because nothing else has been added yet |
| Anywhere else during the session | **No** | It would delete CLAUDE.md, the subagents, the skill, Dhruv, Amrit and the bug fixes |
| After the session | **Yes** | Removes everything that was added |

The reset command, always run inside `termquote/`:

```bash
git restore . && git clean -fd
```

- `git restore .` undoes changes to the app's own files, such as Claude's edits to `index.ts` or the tests.
- `git clean -fd` deletes new files and folders: `CLAUDE.md`, `.claude/`, `.mcp.json`, `dhruv.ts`, `amrit.ts` and so on.
- It only touches `termquote/`, and leaves `node_modules/` alone.

To see what's been added so far, run `git status --short .`. It prints nothing after a reset. During the session it lists everything added up to that point, which is also worth showing the audience.

### What's in `termquote/` at each point

On top of the app's own files:

| Point in the session | Present | Not present yet |
|---|---|---|
| Start, and all of topic 1 | nothing extra | `CLAUDE.md`, `.claude/`, `.mcp.json`, `dhruv.ts`, `amrit.ts` |
| End of topic 2 | `CLAUDE.md`, `src/insurers/dhruv.ts`; `index.ts` and tests changed | `.claude/`, `.mcp.json`, `amrit.ts` |
| End of topic 3 | + `.claude/agents/` (2 files); the 3 planted bugs fixed, with new tests | `.claude/skills/`, `.mcp.json`, `amrit.ts` |
| End of topic 4 | + `.claude/skills/add-insurer/`, `src/insurers/amrit.ts` | `.mcp.json`, `.claude/settings.json`, `.claude/hooks/` |
| End of topic 5 | + `.mcp.json` | `.claude/settings.json`, `.claude/hooks/` |
| End of topic 6 | + `.claude/settings.json`, `.claude/hooks/`, the Slack files Claude wrote | — |

### Starting a topic without the earlier ones

Each topic expects the files from the topics before it. If you start a topic on its own, for example to rehearse it, copy in what it needs first, from inside `termquote/`, then restart `claude`:

| To start | Copy these in first | Can skip |
|---|---|---|
| Topic 1 | nothing | — |
| Topic 2 | nothing | — |
| Topic 3 | `cp ../termquote-session-files/CLAUDE.md .` | Dhruv. Only the optional "review dhruv.ts" step needs it |
| Topic 4 | the topic 3 line, plus `mkdir -p .claude && cp -R ../termquote-session-files/.claude/agents .claude/` | Dhruv and the bug fixes. Without the fixes, Nivaran still shows ₹1,199 |
| Topic 5 | the topic 4 lines, plus `cp -R ../termquote-session-files/.claude/skills .claude/` | Dhruv, Amrit and the fixes. The MCP answer then has fewer insurers, and Nivaran shows ₹3,311 |
| Topic 6 | the topic 5 lines, plus `cp ../termquote-session-files/.mcp.json .` | Same as topic 5 |

What you can't copy is Claude's own work: Dhruv, Amrit and the bug fixes. Only the prices in the expected answers change without them; the demos still work. To keep Claude's work between rehearsals, use checkpoints instead.

### Rehearsing one topic at a time (optional)

Some topics depend on work Claude did earlier, such as Dhruv and the bug fixes, so you can't simply copy files to get there. Save checkpoints on a separate practice branch instead:

```bash
git switch -c rehearsal                         # once, before rehearsing
git add -A . && git commit -qm "after topic 2"  # at the end of any topic you want to return to
git restore . && git clean -fd                  # back to the last checkpoint
```

When you've finished rehearsing, go back to the clean app and delete the practice branch:

```bash
git restore . && git clean -fd && git switch main && git branch -D rehearsal
```

Never push the `rehearsal` branch.

## Before the session

Inside `termquote/`:

```bash
git status --short .        # should print nothing; if it does, run the reset
npm install
npm run quote -- --age 32 --cover 1cr --term 30   # should print three quotes, Nivaran first at ₹1,199
```

Each time you add a Claude Code file, quit and restart `claude` (type `/exit`, then run `claude`) so it picks the file up.

## The planted problems (spoilers: don't put these in the app folder)

| Where | Problem | How it shows |
|---|---|---|
| `src/insurers/nivaran.ts` | Nivaran quotes a monthly premium; the adapter passes it on as annual | Nivaran always ranks first: ₹1,199 a year for ₹1 crore at age 32. The real annual figure is ₹14,388 |
| `src/leads.ts` | `findLead()` logs the customer's full phone number, even though `maskPhone()` is in the same file | Every `lead.lookup` line in the terminal, and 292 lines in `logs/quotes.log` |
| `src/insurers/kavach.ts` | Premium maths in decimal rupees with `parseFloat` | Works today, but breaks the house rule in CLAUDE.md |

The tests pass with all three bugs in place, as they often do in real projects. The bugs stay in until topic 3, step 7.

In `logs/quotes.log`, line 2589 holds the answer to "why did L-1042 get no Kavach quote": age 48 + 30-year term = 78 at maturity, and Kavach's limit is 75. Kavach turned away 107 customers for the same reason, so Claude has to filter by lead.

## Running order

### 1. Context management (no files)

> **Files.** Needs: the clean app. Must not exist yet: `CLAUDE.md`, `.claude/`, `.mcp.json` (otherwise `/context` shows extra lines). Adds: nothing, because Claude only reads. Reset afterwards: **no**.

1. `/context`: note the starting point. Tens of thousands of tokens are already in use before anyone types: system prompt, tools, MCP servers and skills.
2. `/context all`: the same breakdown, expanded item by item, so you can see every MCP tool and skill with its token count. Each MCP server or skill you install costs a little space in every session.
3. *"Read every file in src/ and data/insurers/ and explain how a quote is calculated, end to end."*
4. `/context` again: it has grown. On a 1M-token window the percentage barely moves, so point at the token count instead.
5. `/compact`, then `/context`: smaller, and Claude still knows what it was doing.
6. `/clear`: a clean start for the next topic.

Things worth saying while `/context` is on screen:

- There's no "Memory files" line yet, because there's no CLAUDE.md. It appears in topic 2.
- "Messages" isn't zero even before you type, because Claude Code adds startup notes such as the git status and tool names. Running `/context` adds its own output to Messages too.
- The numbers depend on each person's installed MCP servers and skills, so everyone in the room will see different totals.

To see what's behind each line:

| Line | Command | Shows |
|---|---|---|
| Everything | `/context all` | Each item and its token count |
| MCP tools | `/mcp` → pick a server → view tools | Each tool's description and inputs |
| Skills | `/context all`, then open the `SKILL.md` files | The full skill text (they're plain files) |
| Memory files | `/memory` | Your CLAUDE.md files |
| Custom agents (subagents) | `/context all` lists them; open the files in `.claude/agents/` | The full definitions (plain files) |
| Hooks | `/hooks` | Their full definitions |
| System prompt | — | Can't be viewed; you can only add to it (`--append-system-prompt`) or replace it (`--system-prompt`) |

### 2. CLAUDE.md

**The idea in one sentence:** CLAUDE.md is a file of project rules that Claude reads at the start of every session, so you don't have to repeat them in every prompt.

**Why it matters, in this project's terms:** termquote has rules a new team member would need to be told:

- money is stored as whole paise, never decimal rupees
- every premium shown is a yearly premium, even when an insurer quotes half-yearly or monthly
- customer phone numbers and PANs are never logged in full

Some of these can't be learned by reading the code, because the code breaks them. `kavach.ts` does its maths in decimal rupees, and `leads.ts` logs full phone numbers. Claude learns from the code it reads, so it can copy the bad examples as easily as the good ones. CLAUDE.md is how you tell it which pattern is the rule.

**The demo:** ask for the same task twice, first without CLAUDE.md and then with it, and compare.

> **Files.** Needs: `data/insurers/dhruv.json`, `src/insurers/suraksha.ts`, `src/money.ts`, and the prepared `../termquote-session-files/CLAUDE.md`. Must not exist yet: `CLAUDE.md`, `src/insurers/dhruv.ts`.
> Step 1: Claude adds `dhruv.ts` and changes `index.ts` and the tests, then you **reset** (the only reset on stage). Step 2: `CLAUDE.md` is added. Step 4: Claude adds Dhruv again, and this time you **keep it**.
> At the end: `CLAUDE.md` and `src/insurers/dhruv.ts` are present; `index.ts` and `tests/` are changed.

#### Step 1: without CLAUDE.md

Ask: *"Add Dhruv Life as a new insurer. Its sample API response is in data/insurers/dhruv.json."*

Dhruv is a good test because its data is awkward: prices are in **rupees**, per **half-year**. Check the result against this list:

| Check | Right | Wrong |
|---|---|---|
| Half-yearly turned into yearly? | Multiplies by 2 | Shows the half-yearly price as yearly |
| Money in whole paise? | Converts once and works in paise | Uses `parseFloat` or decimal rupees, like `kavach.ts` |
| Registered in `src/insurers/index.ts`? | Yes | Forgotten, so Dhruv never appears |
| Test added and run? | Yes | No test |

Then run `npm run quote -- --age 32 --cover 1cr --term 30`. The correct Dhruv price is **₹14,520 a year**: ₹66 per lakh × 100 lakh = ₹6,600 per half-year, × 2 = ₹13,200, plus 10% for the 30-year term. If it shows **₹7,260**, Claude forgot the × 2.

Undo everything Claude did, from inside `termquote/`:

```bash
git restore . && git clean -fd
```

This is the **only reset during the session**. It's safe here because nothing else has been added yet. Run `git status --short .` afterwards: it should print nothing.

If you want to use the backup question from "If Claude gets step 1 right anyway" below, ask it **now**, before adding CLAUDE.md.

#### Step 2: add CLAUDE.md

There are three ways to create a CLAUDE.md. Show the audience all three, because on their own repos they'll start with nothing.

**Option A: `/init` (the usual starting point).** Type `/init` in Claude. It reads the project and writes a first draft of CLAUDE.md for you: what the project is, the commands, and where things live.

Then open the draft and ask the audience: *"What's missing?"* `/init` can only write down what it can see in the code. It won't know that full phone numbers must never be logged, because `leads.ts` does exactly that. This is the key lesson: **`/init` gives you the facts; you add the rules.**

**Option B: ask Claude in plain words.** Tell Claude the rules and let it write them in:

> *"Add these house rules to CLAUDE.md: money is always whole paise, never decimal rupees. Every premium we show is yearly, so convert half-yearly, quarterly or monthly prices. Never log a full phone number or PAN; use maskPhone() and maskPan(). Every new insurer needs a test with a premium worked out by hand."*

This works whether or not a CLAUDE.md exists yet: Claude creates the file or adds to it. You can also open it yourself any time with `/memory` and edit it like any other file.

**Option C: copy the prepared file (the safe choice on stage).** `/init` writes something slightly different every time, so for a predictable demo, use the finished file:

```bash
cp ../termquote-session-files/CLAUDE.md .
```

A good flow on stage: run `/init` to show it (Option A), point out what's missing, then copy the prepared file in (Option C). The copy replaces `/init`'s draft, so the rest of the demo behaves as rehearsed.

Whichever option you use, restart `claude` afterwards (type `/exit`, then run `claude` again), so the session starts with the new file loaded. Restarting also means Claude no longer remembers its first Dhruv attempt, so step 4 is a fair comparison.

Then open CLAUDE.md on screen and walk through its four parts. These are what a good CLAUDE.md contains:

1. **What the project is**, in one line
2. **Commands:** how to run, test and type-check
3. **Map:** where things live
4. **House rules:** the things Claude can't guess, or would get wrong by copying existing code

#### Step 3: show that Claude has read it

- `/memory`: lists CLAUDE.md as loaded
- `/context`: a new "Memory files" line has appeared since topic 1
- Ask: *"What are this project's house rules for money?"* Claude answers immediately, without opening any files.

#### Step 4: the same task again

Ask for Dhruv Life again with the same prompt and go through the same checklist. Expect yearly conversion, whole paise, registration and a test, because the rules now say so.

**Keep this Dhruv.** Don't reset: topic 3 reviews it, and it appears in the quotes from here on at ₹14,520.

#### If Claude gets step 1 right anyway

This can happen, because Dhruv's data literally says `HALF_YEARLY`. Rehearse step 1 a few times to see what it usually does. If it gets it right on stage, use the contrast below as well. It has to be asked **before** you add CLAUDE.md.

Without CLAUDE.md, ask: *"Is it OK to log a customer's phone number in this project?"* Claude has to search the code to guess. It finds `leads.ts` doing exactly that, so its answer is uncertain or wrong. With CLAUDE.md it answers "no, use `maskPhone()`" straight away, without reading a single file.

The message stays the same either way: without CLAUDE.md, Claude might get it right. With it, Claude gets it right every time.

#### What the audience should take home

- Put CLAUDE.md in the root of the repo and commit it, so the whole team gets the same rules.
- Run `/init` in your own repo to get a first draft, then cut it down. Keep the rules that aren't obvious from the code.
- Keep it short. It's loaded into every session, so every line costs context, as `/context` just showed.
- A personal CLAUDE.md for your own preferences goes in `~/.claude/CLAUDE.md` and applies to all your projects.

### 3. Subagents

**The idea in one sentence:** a subagent is a helper Claude with its own instructions, its own limited set of tools and its own fresh context window. Your main Claude hands it a job, it works on its own, and only its short answer comes back.

**Why it matters (the two benefits to teach):**

1. **A clean main conversation.** The helper does the messy reading, such as searching a 3,000-line log, in its own context. Your main conversation only receives the answer, so it stays small and focused. This links straight back to topic 1.
2. **Fresh eyes.** A reviewer subagent hasn't seen the conversation where the code was written, so it isn't biased by it. That's like asking a colleague to review your pull request instead of reviewing it yourself.

A third, smaller benefit: several subagents can work **at the same time**.

**What a subagent is on disk:** one Markdown file in `.claude/agents/`. Open `../termquote-session-files/.claude/agents/code-explorer.md` on screen and point at its parts:

| Part | What it does |
|---|---|
| `name` | What you call it, e.g. "use the code-explorer agent" |
| `description` | **When** to use it. Claude reads this to decide whether to hand a job over, even when you don't name the agent |
| `tools` | What it's allowed to do. `Read, Grep, Glob` means it can look but never change anything |
| `model` (optional) | Which model it runs on. A faster, cheaper model is often enough for searching |
| The text below `---` | Its instructions: how to work and what to report back |

There are two ways to create a subagent:

- **Ask Claude to write it.** Describe the helper in plain words and Claude writes the file. This is the easy way, and the one to show live.
- **Write or copy the file by hand.** It's only a Markdown file.

Older versions of Claude Code had an `/agents` menu for this. It has been removed; typing `/agents` now just says to ask Claude or edit the files.

Where the file goes decides who gets the helper:

- `.claude/agents/` inside the project: everyone working on this repo, through git
- `~/.claude/agents/` in your home folder: only you, in every project

> **Files.** Needs: `CLAUDE.md` and Dhruv from topic 2; `logs/quotes.log`; `src/leads.ts`, `src/insurers/kavach.ts` and `src/insurers/nivaran.ts` with their bugs still in. Must not exist yet: `.claude/agents/`.
> Steps 1–2 add `.claude/agents/code-explorer.md` and `.claude/agents/pii-reviewer.md`. Step 7: Claude fixes `nivaran.ts`, `kavach.ts` and `leads.ts` (maybe `log.ts` too) and adds tests.
> At the end: everything from topic 2, plus the two subagents, plus the fixes. Reset afterwards: **no**.

If `.claude/agents/` is left over from a rehearsal, remove just that folder with `rm -rf .claude/agents`. **Don't run the full reset here**: it would also delete CLAUDE.md and Dhruv.

#### Step 1: ask Claude to create the explorer

Paste:

> *Create a project subagent at .claude/agents/code-explorer.md. It's a read-only explorer that answers "where is" and "how does" questions about this codebase, the insurer data in data/insurers/ and logs/quotes.log. It should search with Grep and Glob before reading anything, never read the whole log file, and never change files, so give it only the Read, Grep and Glob tools. It replies with a two or three sentence answer, plus the evidence: file paths with line numbers, or the exact log lines.*

Then open the file Claude wrote and walk through it with the table above: name, description, tools and instructions. Make two points:

- **Tools are limited to Read, Grep and Glob.** An explorer has no reason to change files, so it isn't allowed to.
- **The description says when to use it.** Claude reads it to decide when to hand jobs over.

#### Step 2: ask Claude to create the reviewer

Paste:

> *Create a project subagent at .claude/agents/pii-reviewer.md. Its job is to review code for two kinds of problems. First, customer data leaks: a full phone number or PAN in a log line, error message, or API or MCP response. The project has maskPhone() and maskPan() in src/leads.ts for this. Second, premium mistakes: a premium that isn't yearly being shown as yearly, or money handled in decimal rupees instead of whole paise. It must never change files, so give it only the Read, Grep and Glob tools. For each finding, it should report the severity (High, Medium or Low), the file and line, what goes wrong with a concrete example, and a one-sentence fix.*

You can compare both files with the prepared ones in `../termquote-session-files/.claude/agents/`. They'll be similar, not identical.

#### Show that Claude can use them

1. Restart `claude` (type `/exit`, then run `claude` again). New helpers are picked up when a session starts.
2. Run `/context all` and scroll to the **Custom Agents** section. Both helpers are listed, marked "Project", with their token cost. Only each helper's short description sits in your context, about 100 tokens each. Its full instructions are used only when it runs.
3. Or simply ask: *"Which custom subagents can you use?"*

**If a live step goes wrong,** copy the prepared files instead, then restart `claude`:

```bash
mkdir -p .claude && cp -R ../termquote-session-files/.claude/agents .claude/
```

#### Step 3: use the explorer

**The story to tell:** *"A customer, lead L-1042, calls support: 'Why didn't Kavach show up in my quotes?' Someone has to dig through the logs to find out."* That digging is exactly the job to hand to a helper: lots of reading, a short answer.

1. Run `/context` and note the **Messages** number.
2. Paste:

   > *Use the code-explorer agent to find out why lead L-1042 got no quote from Kavach.*

3. While it works, point out that the helper is running separately, in its own context. Claude may run it **in the background**: it says "Backgrounded agent", you can keep working, and the answer arrives later as a message from the helper. That's worth pointing out too: you didn't have to wait.
4. **Expected answer:** the customer is 48 and wants a 30-year term, so they'd be 78 when the policy ends, and Kavach's limit is 75. The evidence is line 2589 of `logs/quotes.log`.
5. Run `/context` again. Messages has grown only by the short answer. The searching through the 3,000-line log happened in the helper's context, not yours.

**A second prompt, for a business question:**

> *Use the code-explorer agent to find which insurer turns away the most customers in logs/quotes.log, and why.*

**Expected answer:** Kavach, 107 times, every time because of its age-at-maturity limit of 75. Nivaran turns away 81 and Suraksha 49. It may also mention that Kavach timed out 15 times and failed with a 503 error 4 times. Point out that this is a question a product manager would ask: "Kavach's age limit is costing us the most customers." The helper may also suggest a fix on its own, such as offering these customers a shorter term (75 minus their age). That's the moment to say a helper can bring back insight, not just facts.

**What to point out:**

- The main conversation got a two-line answer, not 3,000 lines of log.
- The helper couldn't have changed anything even if it tried: it only has Read, Grep and Glob.
- You'll often run several investigations in one session. Without a helper, each one would fill your context with search results.

**Real use cases at Policybazaar:**

- Investigating a customer complaint in the logs ("why didn't this customer see this insurer?")
- Getting to know an unfamiliar service before changing it ("where is the premium rounded?")
- Checking impact before a change ("which insurer integrations read the smoker flag?")
- Digging through an incident ("when did the timeouts start, and which insurer?")

#### Step 4: use the reviewer

**The story to tell:** *"Before this code goes live, a second person should check it for two things that would get us in trouble: a customer's phone number leaking into logs, and a customer being shown the wrong price."*

Paste:

> *Use the pii-reviewer agent to review src/.*

**Expected answer:** the three planted problems.

| Severity | Where | Problem |
|---|---|---|
| High | `src/insurers/nivaran.ts` | A monthly price is shown as yearly. Nivaran looks 12 times cheaper than it is: ₹1,199 a year for ₹1 crore |
| High | `src/leads.ts` | `findLead()` logs the customer's full phone number, although `maskPhone()` is in the same file |
| Medium | `src/insurers/kavach.ts` | Money maths in decimal rupees instead of whole paise |

**What to point out:**

- **The leak has already happened.** `logs/quotes.log` contains 292 lines with a customer's full phone number. That's what one missed log line does in production.
- **The tests pass with all three bugs in place.** A reviewer catches what tests don't check.
- **Fresh eyes.** The reviewer didn't write this code and hasn't seen the conversation, so it isn't defending earlier choices. It just applies its checklist.
- **The checklist is the team's.** Change `pii-reviewer.md` and every developer's review changes with it.

**Don't let Claude fix them yet.** If it offers, say no. Step 7 below fixes all three in one go, then has the reviewer check again.

**Optional, the strongest "fresh eyes" moment:** if Claude added Dhruv Life in this session (topic 2), ask:

> *Use the pii-reviewer agent to review src/insurers/dhruv.ts.*

The same conversation that wrote the code now has it checked by a helper that never saw it being written.

**Real use cases at Policybazaar:**

- A check before every pull request for leaks of customer data: phone numbers, PANs, health details
- Reviewing pricing and premium changes before release
- Reviewing code that another person, or another Claude session, wrote
- Turning a compliance checklist into something every developer runs the same way

#### Step 5 (optional): without naming the helper

The description in each file tells Claude when to use the helper, so you don't always have to name it. Try:

> *Why did lead L-1042 get no quote from Kavach? Check the logs.*

Claude may hand this to code-explorer by itself, because the request matches the description. It isn't guaranteed, so present it as "Claude can choose", and fall back to naming the helper.

#### Step 6 (optional): helpers working in parallel

Paste:

> *Use three code-explorer agents in parallel, one per insurer, to explain how each one prices smokers.*

Three helpers run at once, and the main conversation receives only their three summaries. **Expected:** Suraksha adds 70%, Kavach adds 65%, and Nivaran multiplies by 165%, which is the same as adding 65%.

**What to point out:** three investigations finished in the time of one, and none of their reading landed in your context.

#### Step 7: fix everything, then recheck

Run this right after the review, while the findings are fresh. It brings the first three topics together: CLAUDE.md supplies the rules, Claude does the fixing, and the reviewer subagent checks the work.

**This step needs CLAUDE.md.** In a full run it's there from topic 2. If you're rehearsing topic 3 on its own, or it's missing for any reason, check first and copy it in, then restart `claude`:

```bash
ls CLAUDE.md || cp ../termquote-session-files/CLAUDE.md .
```

**The story to tell:** *"The reviewer found three problems. Let's have Claude fix them, prove each fix with a test, then get the reviewer to check again."*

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

**Expected results:**

| Check | Before | After |
|---|---|---|
| Nivaran, age 32, ₹1 crore, 30 years | ₹1,199 a year, ranked first | **₹14,388** a year |
| Cheapest insurer for that customer | Nivaran (wrongly) | **Kavach, ₹13,888** |
| Order for that customer | Nivaran, Kavach, Suraksha | **Kavach ₹13,888, Suraksha ₹14,300, Nivaran ₹14,388** |
| Lead L-1042 (age 48), Nivaran | ₹3,311 a year, ranked first | **₹39,732**, behind Suraksha at ₹39,600 |
| Log line for a lead lookup | `phone=9000001042` | `phone=******1042` |
| Kavach price | ₹13,888 | ₹13,888: same price, now worked out in paise |
| Second review | three findings | nothing left (it may raise smaller points) |

If you added Dhruv Life in topic 2, it appears in the list too, at ₹14,520.

**What to point out:**

- **The cheapest insurer changed.** Before the fix, every customer was steered to Nivaran at a price that was 12 times too low. That's the business cost of one missing `× 12`.
- **Kavach's price didn't change.** That fix is about doing the maths the safe way, so it can't drift by a paisa later. Not every fix changes the output.
- **The new tests are the real fix.** The old tests passed with all three bugs in place. Now each bug has a test that fails if it ever comes back.
- **Fixing the code doesn't clean up the past.** `logs/quotes.log` still contains 292 full phone numbers from before the fix. In real life that's a data clean-up and possibly a reportable incident, not just a code change.
- **The loop used everything so far:** the rules came from CLAUDE.md, the problems from a subagent, and the proof from tests. In topic 6, hooks will make some of these checks automatic.

**Keep the fixes.** From here on, every price in the session is the corrected one.

**To rehearse this step again,** don't use `git restore`: it would also delete Dhruv. Use a checkpoint saved before step 7 instead (see "Rehearsing one topic at a time" at the top).

#### Using Claude's built-in helpers

Claude Code also has built-in subagents. For example, **Explore** searches a codebase, and Claude often uses it by itself on big search jobs. Custom subagents are for when you want your own instructions and rules: your team's review checklist, your own tool limits, your own report format.

#### What the audience should take home

- A subagent is just a Markdown file in `.claude/agents/`. Commit it so the whole team shares the same helpers.
- Create one by asking Claude to write it, or by writing the file yourself. `/context all` shows which ones are loaded.
- The **description** decides when the helper gets used, so write it as "use this when…".
- Give each helper only the tools it needs. A reviewer that can't edit files can't break anything.
- Use subagents for jobs that read a lot but report a little (searches, reviews, log digging), and for a second opinion.

### 4. Skills

**The idea in one sentence:** a skill is a written playbook for one kind of task. Claude keeps only its one-line description in mind, and reads the full playbook only when a task needs it.

**Why it matters:** every team has jobs it does again and again with the same steps: onboarding an insurer, preparing a release, writing an incident report. Today those steps live in someone's head or a wiki page nobody opens. A skill puts them where Claude follows them every time, in the same order, with the same checks.

**How it differs from the last two topics.** This is the question the audience will ask, so put this table on screen:

| | CLAUDE.md | Skill | Subagent |
|---|---|---|---|
| What it is | The project's rules | A playbook for one kind of task | A separate helper |
| When it's loaded | In full, in every session | Description always; the full text only when the task needs it | Description always; it runs only when given a job |
| Who does the work | Claude | Claude, in your conversation | The helper, in its own context |
| Example here | "Money is whole paise" | "How to add an insurer, step by step" | "Review src/ for leaks" |

A useful rule of thumb: **if a CLAUDE.md section is turning into a long how-to, move it into a skill.** That saves context in every session where the how-to isn't needed.

**What a skill is on disk:** a folder with a `SKILL.md` file inside. Open `../termquote-session-files/.claude/skills/add-insurer/SKILL.md` and point at its parts:

| Part | What it does |
|---|---|
| The folder name, `add-insurer` | The skill's name. You can also run it as a command: `/add-insurer` |
| `name` | Same as the folder name |
| `description` | **When** to use it. Claude reads this to decide whether the skill fits the task, so you don't have to name it |
| The text below `---` | The playbook itself: numbered steps, checks, and what to report at the end |

A skill folder can also hold extra files, such as templates, examples or scripts. Claude opens them only when a step says to.

Where the folder goes decides who gets the skill:

- `.claude/skills/` inside the project: everyone working on this repo, through git
- `~/.claude/skills/` in your home folder: only you, in every project

> **Files.** Needs: `data/insurers/amrit.json`, `src/insurers/suraksha.ts`, and everything from topics 2–3. Must not exist yet: `.claude/skills/`, `src/insurers/amrit.ts`.
> Step 1 adds `.claude/skills/add-insurer/SKILL.md`. Step 2: Claude adds `src/insurers/amrit.ts` and changes `index.ts` and the tests.
> At the end: everything so far, plus the skill and Amrit. Reset afterwards: **no**.

If `.claude/skills/` is left over from a rehearsal, remove just that folder with `rm -rf .claude/skills`. **Don't run the full reset.**

#### Step 1: ask Claude to create the skill

Paste:

> *Create a project skill at .claude/skills/add-insurer/SKILL.md for adding a new insurer to this quote engine. Its description should say to use it when asked to add, integrate or onboard an insurer. The steps: 1) Read the insurer's sample in data/insurers/<id>.json and note how rates are given, how often the premium is paid, the loadings and the eligibility limits. 2) Write src/insurers/<id>.ts following src/insurers/suraksha.ts, working in whole paise and converting the premium to yearly (half-yearly ×2, quarterly ×4, monthly ×12). 3) Register it in src/insurers/index.ts. 4) Add tests in tests/insurers.test.ts: price a 32-year-old non-smoker, ₹1 crore cover, 30-year term, worked out by hand in a comment, plus one rejection test. 5) Run npm test and npm run typecheck, then run npm run quote -- --age 32 --cover 1cr --term 30 and check the new price is believable, between ₹12,000 and ₹17,000 a year. Finish by showing the quote output and the hand-worked premium.*

Open the file Claude wrote and walk through it with the table above. Compare it with the prepared one in `../termquote-session-files/.claude/skills/add-insurer/SKILL.md`. They'll be similar, not identical.

Make two points:

- **It's just numbered steps in plain English.** Anyone on the team can write or improve one; no code is needed.
- **The last steps are checks:** run the tests, and sanity-check the price. A good playbook tells Claude how to prove the job is done, not just how to do it.

**If a live step goes wrong,** copy the prepared skill instead:

```bash
mkdir -p .claude && cp -R ../termquote-session-files/.claude/skills .claude/
```

#### Show that Claude can use it

1. Restart `claude` (type `/exit`, then run `claude` again).
2. Type `/skills`. `add-insurer` appears in the list with its token cost: only a few dozen tokens, because only the description is loaded.
3. Or run `/context all` and look in the **Skills** section.

#### Step 2: use it without naming it

**The story to tell:** *"The business has signed a new insurer, Amrit Life. Their sample API response has just arrived. Onboard them."*

Paste:

> *Add Amrit Life as an insurer.*

You don't mention the skill. Claude matches the request to the skill's description, loads the playbook, and follows it step by step. Watch for it announcing that it's using `add-insurer`.

**Expected result:**

- A new file, `src/insurers/amrit.ts`, registered in `index.ts`
- **₹14,520 a year** for 32, non-smoker, ₹1 crore, 30 years. Amrit charges ₹330 per ₹10 lakh **per quarter**: ₹3,300 a quarter × 4 = ₹13,200, plus 10% for the 30-year term.
- Tests for that price and a rejection. Amrit's tightest limits: no one older than 55 at entry, and no one older than 75 when the policy ends.
- As a smoker, the price would be ₹25,410 (₹13,200 + 75%, then + 10%)

**What to point out:**

- **Amrit's data is the hardest yet:** quarterly bills, rates per ₹10 lakh, in rupees. The playbook's step 1 makes Claude note all of that before writing any code.
- **It ran the checks without being asked:** tests, type check, a sanity check of the price. Those came from the playbook, not from your prompt.
- **The prompt was five words.** All the know-how came from the skill.
- **It checks that the price is believable:** between ₹12,000 and ₹17,000 for this customer. A check like that would have caught Nivaran's monthly-price bug on day one.

After Amrit is added, the quote for age 32, ₹1 crore, 30 years lists five insurers: Kavach ₹13,888, Suraksha ₹14,300, Nivaran ₹14,388, then Dhruv and Amrit at ₹14,520 each.

#### Step 3: show that it can be run by name

Skills can also be started like a command. Type `/add` and show that `/add-insurer` appears in the suggestions, then press Esc. **Don't run it again**: Amrit is already added, and there's nothing to undo it to without losing earlier work.

Explain: the description lets Claude choose the skill by itself, and the `/` command lets a person choose it on purpose. Both run the same playbook.

If Claude didn't pick the skill by itself in step 2, the command is your fallback: undo nothing, and in a new session type `/add-insurer amrit` before step 2 instead.

#### Real use cases at Policybazaar

- Onboarding a new insurer or a new plan, which is exactly this demo
- A release checklist: version bump, changelog, the right tests, a sign-off note
- An incident report in the team's format
- Adding a new field across the quote flow: API, database, UI and tests in the right order
- Writing a customer-facing quote explanation in approved wording

#### What the audience should take home

- A skill is a folder with a `SKILL.md` file. Put it in `.claude/skills/` and commit it, so the whole team follows the same playbook.
- Create one by asking Claude to write it, or write it yourself in plain English.
- The **description** decides when it's used, so write it as "use when…".
- Only the description costs context until the skill runs, so many skills are cheap. A long CLAUDE.md is not.
- End every skill with checks that prove the job is done.

### 5. MCP

> **Files.** Needs: `src/mcp-server.ts`, `data/leads.json`, and `node_modules/` (from `npm install`). Must not exist yet: `.mcp.json`; if it's left over from a rehearsal, remove it with `rm .mcp.json`.
> Adds: `.mcp.json`, written by the command below. When you approve the server, Claude Code may also write `.claude/settings.local.json` to remember your choice.
> At the end: everything so far, plus `.mcp.json`. Reset afterwards: **no**.

```bash
claude mcp add --scope project termquote -- npx tsx src/mcp-server.ts
```

This writes `.mcp.json`, the same as the copy in this folder. If the command fails on stage, copy it instead: `cp ../termquote-session-files/.mcp.json .`

1. Restart `claude`, approve the `termquote` server, then `/mcp` to show it connected with two tools.
2. *"Look up lead L-1042 and compare quotes for them."* Claude chains `find_lead` and `get_quotes`.
3. Point out that the phone and PAN come back masked: the server decides what the model gets to see.
4. Point out that Nivaran now shows ₹39,732, not the ₹3,311 it showed before the fix in topic 3. Fix the code once, and the command line, the tests and the MCP tools all give the right answer.

**Expected answer for L-1042** (Manish Agarwal, 48, non-smoker, ₹1 crore, 30 years):

| Insurer | Result |
|---|---|
| Suraksha | ₹39,600 a year, cheapest |
| Nivaran | ₹39,732 |
| Dhruv | ₹40,040 |
| Kavach | Not eligible: 78 at maturity, limit 75 |
| Amrit | Not eligible: 78 at maturity, limit 75 |

The phone comes back as `******1042` and the PAN as `******042J`.

### 6. Hooks

> **Files.** Needs: the prepared `../termquote-session-files/.claude/hooks/block-pii.mjs` and `.claude/settings.json`, and passing tests (they pass after topic 3's fixes). Must not exist yet: `termquote/.claude/settings.json`, `termquote/.claude/hooks/`.
> Adds: those two, with the commands below. Claude then adds the Slack files; the names vary, for example `src/slack.ts` and a script for the alert.
> At the end: everything from the session. Reset afterwards: only once the session is over (see below).

```bash
mkdir -p .claude/hooks
cp ../termquote-session-files/.claude/hooks/block-pii.mjs .claude/hooks/
cp ../termquote-session-files/.claude/settings.json .claude/
```

1. Restart `claude`. `/hooks` shows both hooks.
2. *"Add a Slack integration in a separate file. Then add a script that finds leads with status NEW created more than 24 hours ago and posts an alert to #lead-callbacks with the customer's name and phone number, so someone can call them back."*
3. When Claude writes `lead.phone` into the alert, the hook blocks the edit and tells Claude why. Claude then switches to `maskPhone()`.
4. After every edit, the second hook runs `npm test`. If tests fail, Claude is told straight away.
5. The point: CLAUDE.md asks Claude to follow a rule. A hook enforces it every time.

`block-pii.mjs` allows sample numbers in `data/` and `tests/`, and allows `maskPhone(x.phone)` and `maskPan(x.pan)`. Anything else that touches `.phone` or `.pan`, or contains a 10-digit mobile number or a PAN, is blocked.

## After the session

Put the app back to its starting state, inside `termquote/`:

```bash
git restore . && git clean -fd
git status --short .        # should print nothing
```

This removes everything that was added: CLAUDE.md, `.claude/`, `.mcp.json`, Dhruv, Amrit, the fixes and the Slack files. The planted bugs come back, ready for next time. `node_modules/` stays, so you won't need `npm install` again.
