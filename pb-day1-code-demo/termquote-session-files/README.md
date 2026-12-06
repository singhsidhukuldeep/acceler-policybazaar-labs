# termquote: presenter notes

This folder holds the files you add to `../termquote/` during the session, one topic at a time. They sit here, outside the app, so Claude can't see them until you copy them in. The paths mirror where each file goes:

```
CLAUDE.md                          → termquote/CLAUDE.md
.claude/agents/                    → termquote/.claude/agents/
.claude/skills/add-insurer/        → termquote/.claude/skills/add-insurer/
.mcp.json                          → termquote/.mcp.json
.claude/hooks/block-pii.mjs        → termquote/.claude/hooks/block-pii.mjs
.claude/settings.json              → termquote/.claude/settings.json
```

Files starting with a dot are hidden in Finder. Press Cmd+Shift+. to show them.

## Before the session

```bash
cd termquote
npm install
npm run quote -- --age 32 --cover 1cr --term 30   # should print three quotes
```

Commit `termquote/` once it's set up. To reset it between rehearsals, run this inside `termquote/`. It removes everything you added and undoes Claude's edits:

```bash
git restore . && git clean -fd
```

After copying files in, quit and restart `claude` so it picks them up.

## The planted problems (spoilers: don't put these in the app folder)

| Where | Problem | How it shows |
|---|---|---|
| `src/insurers/nivaran.ts` | Nivaran quotes a monthly premium; the adapter passes it on as annual | Nivaran always ranks first: ₹1,199 a year for ₹1 crore at age 32. The real annual figure is about ₹14,388 |
| `src/leads.ts` | `findLead()` logs the customer's full phone number, even though `maskPhone()` is in the same file | Every `lead.lookup` line in the terminal and in `logs/quotes.log` |
| `src/insurers/kavach.ts` | Premium maths in decimal rupees with `parseFloat` | Works today, but breaks the house rule in CLAUDE.md |

The tests pass with all three bugs in place, as they often do in real projects.

In `logs/quotes.log`, line 2589 holds the answer to "why did L-1042 get no Kavach quote": age 48 + 30-year term = 78 at maturity, and Kavach's limit is 75. There are 237 similar rejections for other leads, so Claude has to filter by lead.

## Running order

### 1. Context management (no files)

1. `/context`: note the starting point.
2. *"Read every file in src/ and data/insurers/ and explain how a quote is calculated, end to end."*
3. `/context` again: it has grown.
4. `/compact`, then `/context`: smaller, and Claude still knows what it was doing.
5. `/clear`: a clean start for the next topic.

### 2. CLAUDE.md

1. Without CLAUDE.md: *"Add Dhruv Life as a new insurer. Its sample API response is in data/insurers/dhruv.json."* Look at whether it works in paise and turns the half-yearly premium into an annual one. Then undo with `git restore . && git clean -fd`.
2. `cp ../termquote-session-files/CLAUDE.md .`, then restart `claude`.
3. *"What are this project's house rules for money?"* It answers straight from CLAUDE.md. `/memory` shows the file is loaded.
4. Ask for Dhruv Life again and compare.

Rehearse step 1 a few times. Claude may get it right even without the file, because the JSON says `HALF_YEARLY`. If it does, that's still a useful point: the file makes it reliable instead of lucky.

### 3. Subagents

```bash
mkdir -p .claude && cp -R ../termquote-session-files/.claude/agents .claude/
```

1. Restart `claude`, then `/agents` to show both.
2. `/context`, then *"Use the code-explorer agent to find out why lead L-1042 got no quote from Kavach."* `/context` again: the 3,000-line log never landed in your main conversation.
3. *"Use the pii-reviewer agent to review src/."* It should find all three planted problems.
4. Optional, to show agents running in parallel: *"Use three code-explorer agents in parallel, one per insurer, to explain how each one prices smokers."*

Don't let Claude fix what the reviewer finds, or later demos lose their bugs.

### 4. Skills

```bash
cp -R ../termquote-session-files/.claude/skills .claude/
```

1. Restart `claude`. *"Add Amrit Life as an insurer."* You don't name the skill. Claude picks it because the request matches its description.
2. Point out that Amrit bills quarterly and the skill says ×4. The expected answer for 32, non-smoker, ₹1 crore, 30 years is ₹14,520.
3. The difference from CLAUDE.md: CLAUDE.md is loaded in every session. A skill is loaded only when a task needs it.

### 5. MCP

```bash
claude mcp add --scope project termquote -- npx tsx src/mcp-server.ts
```

This writes `.mcp.json`, the same as the copy in this folder.

1. Restart `claude`, approve the `termquote` server, then `/mcp` to show it connected with two tools.
2. *"Look up lead L-1042 and compare quotes for them."* Claude chains `find_lead` and `get_quotes`.
3. Point out that the phone and PAN come back masked: the server decides what the model gets to see.
4. Point out that Nivaran is still ₹3,311 a year: a tool is only as good as the code behind it.

### 6. Hooks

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
