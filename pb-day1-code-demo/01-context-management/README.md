# 01. Context management

**The idea:** context is everything Claude can see at once. It has a size limit, and everything you do fills it up, so you manage it like any limited resource.

You'll repeat the steps from the demo on your own copy of the termquote app.

## Set up (once, before this lab)

You need Claude Code and Node.js 20 or newer.

```bash
cd acceler-policybazaar-labs/pb-day1-code-demo/termquote
npm install
npm run quote -- --age 32 --cover 1cr --term 30
```

The last command prints three insurers and their yearly prices. If it does, you're ready.

Start Claude **from inside `termquote/`**, and do the same in every lab:

```bash
claude
```

## Step 1: `/context`, the starting point

Type:

```
/context
```

You'll see something like this (your numbers will differ, depending on your model and what you've installed):

```
claude-sonnet-5-5 · 35.7k/1m tokens (4%)

  System prompt: 4.2k
  System tools: 12.6k
  MCP tools: 7.2k
  MCP server instructions: 1.7k
  Skills: 7k
  Messages: 2.9k
  Free space: 931.3k
  Autocompact buffer: 33k
```

A **token** is roughly ¾ of a word. Tens of thousands of tokens are in use before you've typed anything:

| Line | What it is | Can you reduce it? |
|---|---|---|
| **System prompt** | Claude Code's built-in instructions | No |
| **System tools** | Descriptions of the built-in tools (Read, Edit, Bash, Grep…) | No |
| **MCP tools** | Tools from MCP servers connected on your computer. Only short entries are loaded up front | Yes: disconnect servers you don't use (`/mcp`) |
| **MCP server instructions** | Usage notes sent by those servers | Yes, the same way |
| **Skills** | The one-line description of each installed skill | Yes: switch skills off with `/skills` |
| **Messages** | The conversation, including notes Claude Code adds when a session opens | Yes: `/compact` and `/clear` (steps 5 and 6) |
| **Free space** | Room left for your work | — |
| **Autocompact buffer** | Space kept free so Claude Code can summarise the conversation automatically when it's nearly full | No |

Two more lines appear in later labs: **Memory files** (CLAUDE.md, lab 02) and **Custom agents** (subagents, lab 03).

**Try changing the system prompt.** Exit Claude (`/exit`) and start it with an extra instruction:

```bash
claude --append-system-prompt "End every answer with the word: Namaste."
```

Ask *"What does this app do?"*. The answer ends with "Namaste". The extra instruction lasts only for this session. Exit and start `claude` normally again.

A more useful example of adding to the system prompt:

```bash
claude --append-system-prompt "Show every premium both in rupees and in paise."
```

You can also **replace** the system prompt completely. This removes Claude Code's built-in instructions, including how to use its tools safely, so it's for building specialised tools, not everyday work:

```bash
claude --system-prompt "You are a code reviewer. Review what you're shown. Never edit files."
```

For rules that should apply in every session, use CLAUDE.md instead (lab 02).

**Optional: read the system prompt.** There's no command to show it, but each session is saved in `~/.claude/projects/`, and the file contains a copy of the system prompt (checked on Claude Code 2.1.337; the format may change). After sending at least one message in a session, run this **outside** `termquote/`:

```bash
f=$(ls -t ~/.claude/projects/*termquote*/*.jsonl | head -1)
node -e '
const fs = require("fs");
const rec = fs.readFileSync(process.argv[1], "utf8").trim().split("\n").map(JSON.parse).find(m => m.type === "api-request-shape");
const shape = typeof rec.shape === "string" ? JSON.parse(rec.shape) : rec.shape;
fs.writeFileSync("system-prompt.txt", shape.system.map(p => p.text).join("\n\n"));
' "$f" && open system-prompt.txt
```

The session file also holds personal details, such as your email address, so don't share it.

## Step 2: `/context all`, item by item

```
/context all
```

The same categories, with every MCP tool and skill listed separately with its own token cost.

**Notice:** everything you install costs a little context in every session, whether you use it or not. The cost comes from each item's description.

## Step 3: do some real work

Paste:

> *Read every file in src/ and data/insurers/ and explain how a quote is calculated, end to end.*

Claude opens about 16 files. Every file it reads goes into the context and stays there.

**Optional, for a bigger jump:** the log file alone is about 64,000 tokens.

> *Read logs/quotes.log from start to finish, without searching, and summarise what happened.*

Normally Claude searches a big file instead of reading all of it; "without searching" makes it read everything, so you can see the cost.

## Step 4: `/context` again

```
/context
```

**Messages** has grown, to roughly 10,000 tokens after step 3, or around 75,000 with the optional log step. **Free space** has dropped by the same amount. Look at the token count, not the percentage: on a 1-million-token window, the percentage barely moves.

## Step 5: `/compact`, keep the gist

```
/compact
```

Claude replaces the conversation with a summary of it.

1. Run `/context`: Messages has dropped to a few thousand tokens.
2. Ask: *"Without opening any files again, how does an insurer's premium get from the rate table to the yearly price?"* Claude still knows, from the summary.

You can also say what to keep: `/compact keep the details of how premiums are calculated`

**Notice:** a summary keeps the gist, not every detail. Claude Code also compacts automatically when the context is nearly full. Doing it yourself lets you choose when, and what's kept.

## Step 6: `/clear`, start fresh

```
/clear
```

1. Ask: *"What did we just talk about?"* Claude doesn't know.
2. Run `/context`: Messages is back near zero. Everything else is unchanged.

| | `/compact` | `/clear` |
|---|---|---|
| The conversation | Replaced by a summary | Removed completely |
| What Claude remembers | The gist | Nothing |
| Use it when | Same task, conversation getting long | Starting something unrelated |

Use `/clear` before each new lab.

## Key points

- Every session starts with a fixed cost. Install only the MCP servers and skills you use.
- Reading files fills the context fastest. Ask Claude to search, or hand big reading jobs to a subagent (lab 03).
- `/compact` when a long task gets heavy; `/clear` when you switch tasks.
- Check `/context` whenever Claude seems to forget things.

This lab doesn't change any files. Next: [02. CLAUDE.md](../02-claude-md/).
