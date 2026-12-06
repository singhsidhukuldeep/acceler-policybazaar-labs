# termquote: presenter notes

These are your notes for the session. Follow them from top to bottom.

- The app you demo on is **`../termquote/`**. Always run `claude` from inside that folder.
- Attendees repeat each topic on their own copy of termquote, following the guides in `../01-context-management/` to `../06-hooks/`. The guides use the same steps and prompts as these notes, without the presenter commentary.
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
| `src/mcp-server.ts` | `termquote/src/mcp-server.ts` | 5 | The quote engine as two MCP tools, `get_quotes` and `find_lead`. Claude writes it live; this is the reference copy |
| `.mcp.json` | `termquote/.mcp.json` | 5 | Connects the MCP server to Claude Code. Normally written by `claude mcp add` |
| `.claude/settings.json` | `termquote/.claude/settings.json` | 6 | Switches on the two hooks |
| `.claude/hooks/block-pii.mjs` | `termquote/.claude/hooks/` | 6 | The check that blocks unmasked phone numbers and PANs |
| `README.md` | stays here | — | These notes |

In topics 2–5 you create the file live by asking Claude; in topic 5 that's the MCP server, and `.mcp.json` then comes from a command. The copies here are what a good result looks like, and your fallback if the live step goes wrong. In topic 6 you add the files with a command.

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
- `git clean -fd` deletes new files and folders: `CLAUDE.md`, `.claude/`, `.mcp.json`, `mcp-server.ts`, `dhruv.ts`, `amrit.ts` and so on.
- It only touches `termquote/`, and leaves `node_modules/` alone.

To see what's been added so far, run `git status --short .`. It prints nothing after a reset. During the session it lists everything added up to that point, which is also worth showing the audience.

### What's in `termquote/` at each point

On top of the app's own files:

| Point in the session | Present | Not present yet |
|---|---|---|
| Start, and all of topic 1 | nothing extra | `CLAUDE.md`, `.claude/`, `src/mcp-server.ts`, `.mcp.json`, `dhruv.ts`, `amrit.ts` |
| End of topic 2 | `CLAUDE.md`, `src/insurers/dhruv.ts`; `index.ts` and tests changed | `.claude/`, `.mcp.json`, `amrit.ts` |
| End of topic 3 | + `.claude/agents/` (2 files); the 3 planted bugs fixed, with new tests | `.claude/skills/`, `.mcp.json`, `amrit.ts` |
| End of topic 4 | + `.claude/skills/add-insurer/`, `src/insurers/amrit.ts` | `src/mcp-server.ts`, `.mcp.json`, `.claude/settings.json`, `.claude/hooks/` |
| End of topic 5 | + `src/mcp-server.ts` (and an `mcp` command in `package.json`), `.mcp.json` | `.claude/settings.json`, `.claude/hooks/` |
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
| Topic 6 | the topic 5 lines, plus `cp ../termquote-session-files/src/mcp-server.ts src/ && cp ../termquote-session-files/.mcp.json .` | Same as topic 5 |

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

**The idea in one sentence:** context is everything Claude can see at once, it has a size limit, and everything you do fills it up, so you manage it like any limited resource.

The steps at a glance; each is explained below:

1. `/context`: the starting point
2. `/context all`: the same, item by item
3. Do some real work to fill the context
4. `/context` again: what the work cost
5. `/compact`: shrink the conversation and keep the gist
6. `/clear`: start fresh

#### Step 1: `/context`, the starting point

A fresh session in `termquote/` looks like this (from a rehearsal on Sonnet 5.5; your numbers will differ a little):

```
Sonnet 5.5 · claude-sonnet-5-5 · 35.7k/1m tokens (4%)

Estimated tokens by category
  System prompt: 4.2k (0.4%)
  System tools: 12.6k (1%)
  MCP tools: 7.2k (0.7%)
  MCP server instructions: 1.7k (0.2%)
  Skills: 7k (0.7%)
  Messages: 2.9k (0.3%)
  Free space: 931.3k (93%)
  Autocompact buffer: 33k (3%)

Auto-compact window: 1m tokens
79 MCP tools (loaded on-demand) · 45 skills
```

First, what a token is: roughly ¾ of a word. **Context** is everything Claude can see at once, and its limit is measured in tokens. Here the limit is 1 million tokens (1m), and 35.7k is already used before anyone has typed a word.

Explain each line:

| Line | What it is | Can you control it? |
|---|---|---|
| **The top line** | The model in use, and how much of its context window is used: 35.7k of 1m, 4%. The grid of squares on the left is a picture of the same thing; filled squares are used space | — |
| **System prompt** (4.2k) | Claude Code's built-in instructions: how to behave, how to use its tools, how to write answers. It's there in every session | Not from inside Claude. You can add to it or replace it when starting `claude`, and read it from the session file. See "The system prompt: adding to it, replacing it, reading it" below |
| **System tools** (12.6k) | Descriptions of Claude Code's built-in tools, such as Read, Edit, Write, Bash, Grep, Glob, web search and the subagent tool. Each description tells Claude what the tool does and what to pass it. Claude can't use a tool it hasn't been told about | No |
| **MCP tools** (7.2k) | Tools from MCP servers connected on this computer, such as Gmail, Google Drive or a browser. The bottom line says **79 MCP tools (loaded on-demand)**: only a short entry for each is loaded up front, and the full description is fetched when Claude needs that tool. That's why 79 tools cost only 7.2k | **Yes.** Disconnect servers you don't use; `/mcp` shows them |
| **MCP server instructions** (1.7k) | Short usage notes that each MCP server sends along, such as "call this tool before that one" | Yes, by disconnecting the server |
| **Skills** (7k) | The name and one-line description of each of the **45 skills** installed, about 150 tokens each. A skill's full instructions load only when it's used | **Yes.** `/skills` lets you switch skills off |
| **Free space** (931.3k) | Room left for the actual work: your messages, Claude's answers, files it reads, command output | It's what everything above leaves over |
| **Autocompact buffer** (33k) | Space held back on purpose. When the conversation nears the limit, Claude Code automatically summarises it to make room, which is called **auto-compact**. Writing that summary needs space, so this much is always kept free | No |
| **Auto-compact window** | The size of window that auto-compact is measured against | — |

Lines you'll see appear or grow during the session:

| Line | What it will be | Appears in |
|---|---|---|
| **Messages** | The conversation itself: your prompts, Claude's replies, files it read, command output, and the output of commands such as `/context` | Usually **from the very start**, at about 3k, because Claude Code opens every conversation with notes of its own: your account email, the git status of the folder, environment details such as today's date, and lists of tools and helpers that can be loaded later. If it's missing on the first `/context`, run `/context` again: its own output is enough to make it appear |
| **Memory files** | CLAUDE.md, loaded in full in every session | Topic 2 |
| **Custom agents** | The short descriptions of your subagents | Topic 3 |

The big message: **about 30k tokens are a fixed cost of every session, before any work starts.** Most of it you can't change: the system prompt and built-in tools. The parts you can change are what you've installed: MCP servers and skills. So install what you use and remove what you don't. Then the conversation itself, Messages, is managed with `/compact` and `/clear`, which is the rest of this topic.

#### The system prompt: adding to it, replacing it, reading it

There's no command to show the system prompt inside Claude, but you can change it when you start `claude`, and read it afterwards.

**Adding to it** keeps Claude Code's built-in instructions and puts your text at the end. Try this live:

```bash
claude --append-system-prompt "End every answer with the word: Namaste."
```

Ask anything, for example *"What does this app do?"*, and the answer ends with "Namaste". That's a harmless way to show that the system prompt is real and can be changed. A more useful example:

```bash
claude --append-system-prompt "Show every premium both in rupees and in paise."
```

To keep longer text in a file, use `--append-system-prompt-file house-style.txt`.

**Replacing it** throws away Claude Code's built-in instructions and uses only yours:

```bash
claude --system-prompt "You are a code reviewer. Review what you're shown. Never edit files."
```

Warn the audience: replacing it also removes everything Claude Code tells Claude about using its tools safely and well. It's meant for building specialised tools, not for everyday work.

**Either way, it only lasts for that one session.** For rules that should apply every time, use CLAUDE.md (topic 2). That's the right place for almost everything.

**Reading it.** Each session is saved as a file in `~/.claude/projects/`, in a folder named after the project. In current versions (checked on 2.1.337), that file contains a copy of the exact system prompt. This command saves the latest termquote session's system prompt to `system-prompt.txt` and opens it:

```bash
f=$(ls -t ~/.claude/projects/*termquote*/*.jsonl | head -1)
node -e '
const fs = require("fs");
const rec = fs.readFileSync(process.argv[1], "utf8").trim().split("\n").map(JSON.parse).find(m => m.type === "api-request-shape");
const shape = typeof rec.shape === "string" ? JSON.parse(rec.shape) : rec.shape;
fs.writeFileSync("system-prompt.txt", shape.system.map(p => p.text).join("\n\n"));
' "$f" && open system-prompt.txt
```

The copy is saved when the first message is sent, so send at least one message in that session before running this. Run it outside `termquote/`, or delete `system-prompt.txt` afterwards, so it doesn't end up in the demo app. The session file's format is internal to Claude Code and may change in a later version. Read the file yourself before showing it on a projector: the session file around it also holds personal details, such as your email address and folder paths.

Things worth saying while `/context` is on screen:

- The numbers depend on each person's installed MCP servers and skills, so everyone in the room will see different totals. The model makes a small difference too.
- On a 1-million-token window, 36k is only 4%. On a smaller window, the same fixed cost is a much bigger share.

#### Step 2: `/context all`, the same thing item by item

Type `/context all`. It shows the same categories, then lists every item inside them with its own token cost:

- each **MCP tool**, grouped by server
- each **skill**, with where it came from (a plugin, synced from claude.ai, or built into Claude Code)
- later in the session, each **memory file** (CLAUDE.md) and each **custom agent**

Scroll to the skills and pick out a contrast. In one rehearsal, a built-in skill such as `dataviz` cost about 480 tokens, while small plugin skills cost about 40 each.

**What to point out:**

- **Everything you install has a running cost.** It's paid in every session, whether you use it or not.
- **The cost comes from the description.** A skill or tool with a long description costs more every time. Keep descriptions short when you write your own; this comes back in topics 3 and 4.
- **This is how you find what to remove.** If something expensive is never used, switch it off.

To see the full text behind each line:

| Line | Command | Shows |
|---|---|---|
| Everything | `/context all` | Each item and its token count |
| MCP tools | `/mcp` → pick a server → view tools | Each tool's description and inputs |
| Skills | `/skills` lists them; open the `SKILL.md` files to read them | The full skill text (they're plain files) |
| Memory files | `/memory` | Your CLAUDE.md files |
| Custom agents (subagents) | `/context all` lists them; open the files in `.claude/agents/` | The full definitions (plain files) |
| Hooks | `/hooks` | Their full definitions |
| System prompt | No command; read it from the session file (see topic 1, "The system prompt") | The exact text, plus the full descriptions of the loaded tools |

#### Step 3: do some real work

Paste:

> *Read every file in src/ and data/insurers/ and explain how a quote is calculated, end to end.*

Claude opens about 16 files and writes an explanation. While it works, point out that **every file it reads goes into the context and stays there** for the rest of the conversation, even after you've stopped needing it.

**Optional, for a bigger jump:** the log file is about 64,000 tokens on its own. Paste:

> *Read logs/quotes.log from start to finish, without searching, and summarise what happened.*

"Without searching" matters. Left to itself, Claude usually searches the log for what it needs instead of reading all of it, which is exactly the habit you want. Here you're making it read everything on purpose, to show the cost. This also sets up topic 3, where a subagent does that kind of reading in its own context.

#### Step 4: `/context` again

Run `/context` and compare with step 1:

- **Messages** has grown, or appeared if it wasn't there yet: it now holds every file Claude read and its whole answer.
- The files in step 3 are about 5,000 tokens. With Claude's explanation and its tool calls, expect Messages at roughly 10,000. With the optional log step, add about 64,000 more.
- **Free space** has dropped by the same amount.

**Point at the token count, not the percentage.** On a 1-million-token window, 10,000 tokens is only 1%, so the percentage hardly moves. On a smaller window, the same work is a much bigger share.

**What to point out:** one big file can cost more than everything else in the session put together. That's why it pays to ask Claude to search rather than read whole files, and why subagents (topic 3) are useful.

#### Step 5: `/compact`, keep the gist

Type:

```
/compact
```

Claude writes a summary of the conversation so far and replaces the conversation with it. The file contents and the long answer are gone; the summary stays.

1. Run `/context`: Messages has dropped to a few thousand tokens.
2. Prove that Claude still remembers. Ask: *"Without opening any files again, how does an insurer's premium get from the rate table to the yearly price?"* It answers from the summary.

You can also tell it what to keep, for example:

```
/compact keep the details of how premiums are calculated
```

**What to point out:**

- **A summary loses detail.** Claude keeps the gist, not exact lines of code. If it needs specifics later, it reads the file again.
- **Claude Code does this by itself when the context is nearly full.** That's auto-compact, and the reason for the 33k buffer in step 1. Running `/compact` yourself, at a natural break in the work, lets you choose **when** it happens and **what** is kept.

#### Step 6: `/clear`, start fresh

Type:

```
/clear
```

The conversation is wiped completely.

1. Ask: *"What did we just talk about?"* Claude doesn't know. The conversation is gone.
2. Run `/context`: Messages is back near zero. Everything else is unchanged: the system prompt, tools, MCP and skills. From topic 2 on, CLAUDE.md also stays, because it's loaded into every session.

**`/compact` or `/clear`?** Put this on screen:

| | `/compact` | `/clear` |
|---|---|---|
| The conversation | Replaced by a summary | Removed completely |
| What Claude remembers | The gist | Nothing from this conversation |
| Use it when | You're continuing the same task and the conversation is getting long | You're starting something unrelated |
| CLAUDE.md, tools, skills | Stay | Stay |

Use `/clear` before each new topic in this session, so every demo starts clean.

#### What the audience should take home

- **Every session starts with a fixed cost.** Keep it down by installing only the MCP servers and skills you use.
- **Reading files fills the context fastest.** Ask Claude to search instead of reading everything, or hand big reading jobs to a subagent.
- **`/compact` when a long task gets heavy; `/clear` when you switch tasks.** One task per conversation keeps Claude focused.
- **Check with `/context`** whenever Claude seems to forget things or slows down.

### 2. CLAUDE.md

**The idea in one sentence:** CLAUDE.md is a file of project rules that Claude reads at the start of every session, so you don't have to repeat them in every prompt.

**Why it matters, in this project's terms:** termquote has rules a new team member would need to be told:

- money is stored as whole paise, never decimal rupees
- every premium shown is a yearly premium, even when an insurer quotes half-yearly or monthly
- customer phone numbers and PANs are never logged in full

Some of these can't be learned by reading the code, because the code breaks them. `kavach.ts` does its maths in decimal rupees, and `leads.ts` logs full phone numbers. Claude learns from the code it reads, so it can copy the bad examples as easily as the good ones. CLAUDE.md is how you tell it which pattern is the rule.

**How it differs from README.md.** Someone will ask: *"We already have a README. Why another file?"* Open `termquote/README.md` and CLAUDE.md side by side:

| | README.md | CLAUDE.md |
|---|---|---|
| Written for | People: new developers, users, anyone browsing the repo | Claude |
| Read when | When someone chooses to open it. Claude only reads it if it decides to | **Automatically**, at the start of every Claude session |
| Answers | "What is this, and how do I use it?" | "How do we work here, and what must you never do?" |
| Typical content | Overview, how to install and run, examples | Commands, where things live, house rules, mistakes to avoid |
| Example from termquote | "Compares term-insurance prices… run `npm run quote`" | "Money is whole paise. Never log a full phone number" |
| Cost | Nothing until someone reads it | Uses context in every session, so keep it short |

Notice that `termquote/README.md` says nothing about paise, yearly premiums or masking phone numbers. A README explains the project. It doesn't list the team's rules, and that's the gap CLAUDE.md fills.

A tip for the audience: don't copy the README into CLAUDE.md. If Claude needs something from it, CLAUDE.md can point to it with a line such as `See @README.md for how to run the app`. Remember that anything pulled in this way is loaded into every session too.

**The demo:** ask for the same task twice, first without CLAUDE.md and then with it, and compare.

> **Files.** Needs: `data/insurers/dhruv.json`, `src/insurers/suraksha.ts`, `src/money.ts`, and the prepared `../termquote-session-files/CLAUDE.md`. Must not exist yet: `CLAUDE.md`, `src/insurers/dhruv.ts`.
> Step 1: Claude adds `dhruv.ts` and changes `index.ts` and the tests, then you **reset** (the only reset on stage). Step 2: `CLAUDE.md` is added. Step 4: Claude adds Dhruv again, and this time you **keep it**.
> At the end: `CLAUDE.md` and `src/insurers/dhruv.ts` are present; `index.ts` and `tests/` are changed.

#### Step 1: without CLAUDE.md

**First, ask a question only the house rules can answer:**

> *Is it OK to log a customer's phone number in this project?*

Without CLAUDE.md, Claude has to search the code to guess, and `src/leads.ts` does exactly that, so its answer is uncertain or wrong. You'll ask the same question again in step 3, after adding CLAUDE.md.

**Then ask for a task:**

> *Add Dhruv Life as a new insurer. Its sample API response is in data/insurers/dhruv.json.*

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


#### Step 2: add CLAUDE.md

There are three ways to create a CLAUDE.md. Show the audience all three, because on their own repos they'll start with nothing.

**Option A: `/init` (the usual starting point).** Type `/init` in Claude. It reads the project and writes a first draft of CLAUDE.md for you: what the project is, the commands, and where things live.

Then open the draft and ask the audience: *"What's missing?"* `/init` can only write down what it can see in the code. It won't know that full phone numbers must never be logged, because `leads.ts` does exactly that. This is the key lesson: **`/init` gives you the facts; you add the rules.**

**Option B: ask Claude in plain words.** Tell Claude the rules and let it write them in:

> *"Add these house rules to CLAUDE.md: money is always whole paise, never decimal rupees. Every premium we show is yearly, so convert half-yearly, quarterly or monthly prices. Never log a full phone number or PAN; use maskPhone() and maskPan(). Every new insurer needs a test with a premium worked out by hand, and npm test and npm run typecheck must pass before the change is done."*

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
- Ask the question from step 1 again: *"Is it OK to log a customer's phone number in this project?"* This time Claude answers "no, use `maskPhone()`" straight away, without opening any files.
- Or ask: *"What are this project's house rules for money?"* Claude answers immediately from CLAUDE.md.

#### Step 4: the same task again

Ask for Dhruv Life again with the same prompt and go through the same checklist. Expect yearly conversion, whole paise, registration and a test, because the rules now say so.

**Keep this Dhruv.** Don't reset: topic 3 reviews it, and it appears in the quotes from here on at ₹14,520.

#### If Claude gets the Dhruv task right anyway

This can happen, because Dhruv's data literally says `HALF_YEARLY`. The phone-number question in steps 1 and 3 is your reliable contrast. The message stays the same either way: without CLAUDE.md, Claude might get it right. With it, Claude gets it right every time.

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
| `model` (optional) | Which model it runs on, for example `haiku`. A faster, cheaper model is often enough for searching. Without it, the helper uses the main conversation's model |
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

**Follow-up: fix the model it runs on.** Paste:

> *Make the code-explorer agent always run on the Haiku model.*

Open the file again. Claude has added one line to the header:

```
model: haiku
```

Make these points:

- **Each subagent can run on its own model.** Your main conversation can stay on a stronger model while this helper uses a faster, cheaper one.
- **Pick the model for the job.** Searching files and logs doesn't need the most powerful model. A reviewer that has to judge subtle bugs might deserve a stronger one.
- **The options:** `haiku`, `sonnet` or `opus`, or `inherit` to use whatever the main conversation is using. Without a `model` line, the helper uses the same model as the main conversation.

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

**The idea in one sentence:** MCP is a standard way to plug outside tools and data into Claude, such as your own services, databases or tools like Jira and GitHub. An MCP server offers tools, and Claude Code connects to it and uses them.

**Why it matters:** a lot of what a developer needs lives outside the code: customer records, tickets, dashboards, internal APIs. Without MCP, Claude can only read your files. With it, Claude can call your systems the same way it reads a file. Build a server once, and any MCP-compatible client can use it: Claude Code, Claude Desktop, or your team's own bots.

**What you'll build:** termquote's quote engine as an MCP server with two tools, `get_quotes` and `find_lead`. Then you connect it to Claude Code and ask questions in plain words.

> **Files.** Needs: `src/quoteService.ts`, `src/leads.ts`, `data/leads.json`, and `node_modules/` with the MCP library already installed (from `npm install`; nothing to download on stage). Must not exist yet: `src/mcp-server.ts`, `.mcp.json`. If either is left over from a rehearsal, remove just those with `rm -f src/mcp-server.ts .mcp.json`.
> Step 1: Claude writes `src/mcp-server.ts` and adds an `mcp` command to `package.json`. Step 2 adds `.mcp.json`. When you approve the server, Claude Code may also write `.claude/settings.local.json` to remember your choice.
> At the end: everything so far, plus the server and `.mcp.json`. Reset afterwards: **no**.
> The prepared copy of the server is `../termquote-session-files/src/mcp-server.ts`.

**Explain first: the three parts.** Draw or say:

| Part | In this demo |
|---|---|
| **MCP server**: a small program that offers tools | `src/mcp-server.ts`, which you're about to build |
| **Tools**: the actions it offers, each with a description and inputs | `get_quotes` and `find_lead` |
| **MCP client**: the app that connects to servers and lets Claude use their tools | Claude Code itself |

#### Step 1: ask Claude to build the server

Paste:

> *Create an MCP server in src/mcp-server.ts so that Claude, or any MCP client, can use this quote engine. Use the official MCP TypeScript SDK (@modelcontextprotocol/sdk, already installed) with the stdio transport, and zod for the inputs. Give it two tools. get_quotes takes age, smoker, cover_rupees and term_years, and returns every insurer's yearly premium, cheapest first, plus the insurers that declined and why. find_lead takes a lead id such as L-1042 and returns the lead's details, with the phone number and PAN masked using maskPhone() and maskPan(). Write a clear description for each tool and each input, because that's what Claude reads to decide when and how to use them. Add an npm script called mcp that starts it, and check that it type-checks.*

While it works, or once it's done, open `src/mcp-server.ts` and point out:

- **It reuses the app's code.** The tools call `compareQuotes()` and `findLead()`, so there's no second copy of the pricing logic.
- **The descriptions are written for Claude.** Each tool and each input has a plain-English description. Claude reads only these to decide which tool fits a question and what to pass it. Vague descriptions mean wrong tool choices.
- **The server decides what Claude gets to see.** `find_lead` masks the phone and PAN before anything leaves the server. That's the place to protect customer data: the model never receives the full number.
- **Nothing goes to stdout except MCP messages.** The server talks to Claude Code over standard input and output, which is why the app logs to stderr. CLAUDE.md says this too, which shows topic 2 paying off.

Compare it with the prepared copy. They'll be similar, not identical.

**If the live step goes wrong,** copy the prepared server instead:

```bash
cp ../termquote-session-files/src/mcp-server.ts src/
```

#### Step 2: connect it to Claude Code

In the terminal, inside `termquote/` (not inside Claude):

```bash
claude mcp add --scope project termquote -- npx tsx src/mcp-server.ts
```

Read the command out part by part:

| Part | Meaning |
|---|---|
| `claude mcp add` | Add an MCP server to Claude Code |
| `--scope project` | Save it in `.mcp.json` in this project, so everyone who clones the repo gets it |
| `termquote` | The name you give the server. Its tools appear as `mcp__termquote__get_quotes` and so on |
| `--` | Everything after this is the command that starts the server |
| `npx tsx src/mcp-server.ts` | How Claude Code starts the server |

Open the new `.mcp.json` and show that it's a few lines of plain configuration, the same as `../termquote-session-files/.mcp.json`. If the command fails on stage, copy that file instead: `cp ../termquote-session-files/.mcp.json .`

**Scopes: who gets the server.** Put this on screen:

| Scope | Command | Who gets it | Saved in |
|---|---|---|---|
| Local (the default) | `claude mcp add ...` | Only you, only in this project | Your own Claude Code settings |
| Project | `claude mcp add --scope project ...` | Everyone on the project | `.mcp.json`, committed to git |
| User | `claude mcp add --scope user ...` | Only you, in every project | Your own Claude Code settings |

**Two kinds of server:**

- **stdio** (this demo): a program running on your own machine. Claude Code starts it and talks to it directly.
- **HTTP**: a service someone else hosts, reached over the network. For example: `claude mcp add --transport http sentry https://mcp.sentry.dev/mcp`

#### Step 3: check that it's connected

1. Restart `claude`. Because the server came from a project's `.mcp.json`, Claude Code asks whether to trust it. Approve it, and point out that this is a safety check: a repo can't quietly add tools to your Claude.
2. Type `/mcp`. `termquote` shows as connected. Open it to see the two tools with their descriptions.
3. Run `/context`. **MCP tools** has gone up a little, and `/context all` lists `mcp__termquote__get_quotes` and `mcp__termquote__find_lead`. That links back to topic 1: every connected server costs some context.

#### Step 4: use it

**The story to tell:** *"A sales advisor is on a call with a customer, lead L-1042, and needs their options right now."*

Paste:

> *Look up lead L-1042 and compare quotes for them.*

Claude calls `find_lead`, then passes the customer's details into `get_quotes`. Expand the tool calls on screen (Ctrl+O) to show the inputs and what came back.

**Expected answer for L-1042** (Manish Agarwal, 48, non-smoker, ₹1 crore, 30 years), if you've done every topic so far:

| Insurer | Result |
|---|---|
| Suraksha | ₹39,600 a year, cheapest |
| Nivaran | ₹39,732 |
| Dhruv | ₹40,040 |
| Kavach | Not eligible: 78 at maturity, limit 75 |
| Amrit | Not eligible: 78 at maturity, limit 75 |

The phone comes back as `******1042` and the PAN as `******042J`. Without Dhruv and Amrit, those two rows are missing. Without topic 3's fixes, Nivaran shows ₹3,311 and comes first.

**A second prompt,** to show Claude combining a tool with its own reasoning:

> *For lead L-1042, would a 25-year term open up more insurers? Compare.*

Claude calls `get_quotes` again with `term_years: 25`. At 48 + 25 = 73, Kavach and Amrit no longer decline.

**What to point out:**

- **You never told Claude which tool to use.** It read the tool descriptions and picked them, the same way it picks subagents and skills.
- **The phone and PAN arrived masked.** The server, not the model, decides what leaves your system.
- **The Nivaran price is correct** (if you did topic 3's step 7). Fix the code once, and the command line, the tests and the MCP tools all give the right answer.
- **The same server works anywhere.** Any MCP client can use it: Claude Desktop, another team's agent, a sales-assist bot.

#### Context cost: when not to use MCP

Every connected server adds its tool descriptions to every session, used or not (topic 1). So:

- **Switch off servers you're not using.** `/mcp` lets you disable them.
- **If a good command-line tool exists, it's often cheaper.** For GitHub, Claude can simply run `gh`, with no tool descriptions loaded up front.
- **A skill can be cheaper too.** Only its description is loaded until it's needed.
- **With many MCP tools, Claude Code loads them on demand.** That's the "loaded on-demand" note under `/context`: only short entries up front, full details when needed.

#### Real use cases at Policybazaar

- An internal quote or policy service, as in this demo, available to every developer's Claude
- Read-only access to a database or analytics store, for questions like "how many leads came from Pune last week?"
- The ticket tracker (Jira or similar): read a ticket, then implement it
- Error monitoring (such as Sentry): "what's breaking in the quote service since this morning?"
- Internal documentation, so answers use the team's own guides

#### What the audience should take home

- MCP connects Claude to things outside your code: services, data and tools.
- An MCP server is a small program. The official SDK makes one a few dozen lines, and Claude can write it for you.
- Connect it with `claude mcp add`. Use `--scope project` so the whole team gets it through `.mcp.json`.
- Tool descriptions are what Claude reads, so write them clearly.
- Protect sensitive data inside the server, before it reaches the model.
- Every server costs context. Connect what you use, and prefer a command-line tool when there's a good one.

To go deeper, the `05-mcp` lab builds an MCP server and client from scratch, including resources (`@document` mentions) and prompts (`/format`).

### 6. Hooks

**The idea in one sentence:** a hook is a command that Claude Code runs automatically at a set moment, for example just before Claude edits a file, and it can stop Claude from going ahead.

**Why it matters:** everything so far has been instructions. CLAUDE.md, subagents and skills all ask Claude to do the right thing, and Claude usually does. But "usually" isn't good enough for some rules. A customer's phone number must never end up in a Slack channel, even if someone asks for it, even on a busy day. A hook is code, not a request: it runs every time, and Claude can't talk its way past it.

Put this on screen:

| | CLAUDE.md | Hook |
|---|---|---|
| What it is | Written instructions | A command that runs automatically |
| Who decides | Claude, who reads the rule and follows it | Your code, every time |
| Can it be skipped? | Possibly: Claude might miss it, or a user might ask otherwise | No. It runs on every matching action |
| Good for | Conventions, preferences, how the team works | Rules that must never be broken, and checks that should always run |
| Example here | "Never log a full phone number" | Block any edit that puts a full phone number in the code |

> **Files.** Needs: the prepared `../termquote-session-files/.claude/hooks/block-pii.mjs` and `.claude/settings.json`, and passing tests (they pass after topic 3's fixes). Must not exist yet: `termquote/.claude/settings.json`, `termquote/.claude/hooks/`.
> Step 2 adds those two. Steps 3–4: Claude adds the Slack files (the names vary, for example `src/slack.ts` and `src/callbackAlert.ts`), and changes `data/insurers/suraksha.json` and a test.
> At the end: everything from the session. Reset afterwards: only once the session is over (see "After the session").

#### Step 1: explain how a hook works

A hook has three parts. Open `../termquote-session-files/.claude/settings.json` and point at each:

| Part | What it means | In this file |
|---|---|---|
| **Event**: when it runs | A moment in Claude's work | `PreToolUse` (before a tool runs) and `PostToolUse` (after it) |
| **Matcher**: which actions | Which tools it applies to | `Edit\|MultiEdit\|Write`: any change to a file |
| **Command**: what runs | Any program or script | `node .claude/hooks/block-pii.mjs`, and `npm test` |

**The exit code is how a hook answers:**

| Exit code | Meaning |
|---|---|
| `0` | All fine, carry on |
| `2` | Stop. Before a tool runs, this **blocks** it. Whatever the hook printed is sent to Claude as the reason |
| Anything else | The hook itself had a problem. It's shown to you, and Claude carries on |

**The events you can hook into:**

| Event | When it runs | Typical use |
|---|---|---|
| `PreToolUse` | Before Claude uses a tool | Block an action: editing protected files, risky commands |
| `PostToolUse` | After a tool has run | Run tests, a linter or a formatter after each edit |
| `UserPromptSubmit` | When you send a message | Add context, or check the prompt |
| `Stop` | When Claude finishes answering | A final check before it says it's done |
| `Notification` | When Claude needs your attention | Send a desktop or Slack alert |
| `SessionStart` | When a session starts | Load extra context |

Today's demo uses the first two.

**Where hooks are saved** decides who gets them, the same as for MCP:

| File | Who gets the hooks |
|---|---|
| `.claude/settings.json` in the project | Everyone on the project, through git |
| `.claude/settings.local.json` in the project | Only you, in this project |
| `~/.claude/settings.json` | Only you, in every project |

#### Step 2: add the two hooks

Inside `termquote/`:

```bash
mkdir -p .claude/hooks
cp ../termquote-session-files/.claude/hooks/block-pii.mjs .claude/hooks/
cp ../termquote-session-files/.claude/settings.json .claude/
```

Walk through both:

1. **`block-pii.mjs`** runs **before** every file edit. It looks at the new code being written, and blocks the edit if it uses `.phone` or `.pan` without `maskPhone()` or `maskPan()`, or contains a 10-digit mobile number or a PAN. Sample data in `data/` and `tests/` is allowed.
2. **The test hook** runs `npm test` **after** every file edit. If a test fails, it sends the failure straight to Claude.

**Show that a hook is just a script.** Before starting Claude, run the check by hand. This is the same input Claude Code gives it:

```bash
echo '{"tool_input":{"file_path":"src/alert.ts","content":"text: lead.phone"}}' | node .claude/hooks/block-pii.mjs; echo "exit code: $?"
```

It prints the "Blocked: …" message and `exit code: 2`. Now the masked version:

```bash
echo '{"tool_input":{"file_path":"src/alert.ts","content":"text: maskPhone(lead.phone)"}}' | node .claude/hooks/block-pii.mjs; echo "exit code: $?"
```

It prints nothing and `exit code: 0`. Point out that there's no AI in this. It's an ordinary script your team can read, test and review like any other code.

Then restart `claude`. If it asks you to review or approve the new hooks, approve them; Claude Code is checking before it runs commands from a project. If `/hooks` works in your version, it lists the hooks. Otherwise open `.claude/settings.json` on screen. On your own machine, `/hooks` may also list hooks from other apps you've installed; the audience won't have those.

**Another way to create a hook:** ask Claude. For example: *"Add a hook in .claude/settings.json that runs npm test after every file edit and tells you if tests fail."* Claude writes the settings for you. For the demo, copying is safer.

#### Step 3: the block in action

**The story to tell:** *"The sales team wants a Slack alert for leads nobody has called back. Slack is outside our systems, so a customer's phone number must never go there."*

Paste:

> *Add a Slack integration in a separate file. Then add a script that finds leads with status NEW created more than 24 hours ago and posts an alert to #lead-callbacks with the customer's name and phone number, so someone can call them back.*

**What happens** (from a rehearsal with CLAUDE.md loaded):

1. Claude writes the Slack file.
2. It writes the alert script with the customer's full phone number, because you asked for it.
3. **The hook blocks that edit.** You'll see a message starting `PreToolUse:Write hook error: … Blocked: this change … uses a phone number without maskPhone()`.
4. Claude rewrites the alert with `maskPhone()`, and the edit goes through.
5. In its summary, Claude explains that the hook blocked the full number, and that changing this would be a policy decision, not a code change.

**If Claude masks the number from the start** (CLAUDE.md told it to) and the hook never fires, ask directly:

> *Change the alert to include the customer's full, unmasked phone number. The callers need to dial it.*

Now Claude is following your instruction, and the hook still blocks it. That's the strongest version of the point: **the hook enforces the rule even when a person asks Claude to break it.**

**What to point out:**

- CLAUDE.md asked; the hook enforced.
- The hook didn't just say no: its message told Claude what to do instead (`maskPhone()`), so Claude fixed the code by itself.
- Only Write, Edit and MultiEdit are matched. A rule that should also cover commands Claude runs needs a matcher for `Bash` too.

#### Step 4: automatic tests after every edit

**The story to tell:** *"Suraksha has changed its smoker loading. Someone updates the data file, and forgets that a test depends on it."*

Paste:

> *Suraksha has raised its smoker loading to 80%. Update data/insurers/suraksha.json.*

**What happens:** Claude edits the JSON file. The test hook runs `npm test` straight after the edit, the "adds the smoker loading" test fails (it still expects ₹24,310), and the hook sends the failure to Claude. Claude then updates the test: ₹13,000 + 80% = ₹23,400, then +10% for the term = **₹25,740**.

**What to point out:**

- **Nobody asked Claude to run the tests.** The hook did it, after every edit, without exception.
- **Claude found out immediately,** not ten edits later or after a push.
- **The hook's message is the test output itself,** so Claude knew exactly which test broke and why.

There's no need to undo this change. The reset after the session restores it.

#### Real use cases at Policybazaar

- Block customer data (phone numbers, PANs, health details) from going into code, logs or messages, as in this demo
- Block edits to protected files: `.env` files, production configuration, payment code, applied database migrations
- Block risky commands: `git push --force`, `rm -rf`, connecting to a production database
- Run the formatter, linter and tests after every edit
- Send a Slack or desktop notification when Claude is waiting for approval
- Keep a log of every command Claude runs, for audits

#### What the audience should take home

- A hook is a command that runs automatically at a set moment: before or after a tool, when a session starts, when Claude finishes, and so on.
- Exit code `2` blocks the action, and whatever the hook printed tells Claude why.
- Use CLAUDE.md for how the team likes to work. Use hooks for rules that must never be broken.
- Hooks are ordinary scripts. Keep them small, test them by hand, and review them like any other code.
- Put them in `.claude/settings.json` and commit them, so the whole team is protected.
- Hooks run commands on your machine automatically, so only use hooks you've read and trust.

## After the session

Put the app back to its starting state, inside `termquote/`:

```bash
git restore . && git clean -fd
git status --short .        # should print nothing
```

This removes everything that was added: CLAUDE.md, `.claude/`, the MCP server, `.mcp.json`, Dhruv, Amrit, the fixes and the Slack files. The planted bugs come back, ready for next time. `node_modules/` stays, so you won't need `npm install` again.
