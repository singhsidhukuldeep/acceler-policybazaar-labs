# 05. MCP

**The idea:** MCP is a standard way to plug outside tools and data into Claude: your own services, databases, or tools like Jira and GitHub. An MCP server offers tools, and Claude Code connects to it and uses them.

You'll turn termquote's quote engine into an MCP server, connect it to Claude Code, and ask questions in plain words.

| Part | In this lab |
|---|---|
| **MCP server**: a small program that offers tools | `src/mcp-server.ts`, which you'll build |
| **Tools**: actions it offers, each with a description and inputs | `get_quotes` and `find_lead` |
| **MCP client**: the app that connects and lets Claude use the tools | Claude Code |

## Before you start

Work in `termquote/`, with `claude` started there. The MCP library is already installed by `npm install`. You need CLAUDE.md from lab 02. If you skipped earlier labs, copy in their files, then restart Claude:

```bash
ls CLAUDE.md || cp ../termquote-session-files/CLAUDE.md .
mkdir -p .claude && cp -Rn ../termquote-session-files/.claude/agents ../termquote-session-files/.claude/skills .claude/
```

## Step 1: build the server

> *Create an MCP server in src/mcp-server.ts so that Claude, or any MCP client, can use this quote engine. Use the official MCP TypeScript SDK (@modelcontextprotocol/sdk, already installed) with the stdio transport, and zod for the inputs. Give it two tools. get_quotes takes age, smoker, cover_rupees and term_years, and returns every insurer's yearly premium, cheapest first, plus the insurers that declined and why. find_lead takes a lead id such as L-1042 and returns the lead's details, with the phone number and PAN masked using maskPhone() and maskPan(). Write a clear description for each tool and each input, because that's what Claude reads to decide when and how to use them. Add an npm script called mcp that starts it, and check that it type-checks.*

Open `src/mcp-server.ts` and notice:

- **It reuses the app's code** (`compareQuotes()`, `findLead()`), so there's no second copy of the pricing logic.
- **The descriptions are written for Claude.** Claude reads only these to decide which tool fits a question.
- **The server masks the phone and PAN** before anything leaves it. The model never receives the full number.
- **Nothing is printed to stdout except MCP messages,** because that's the channel the server uses to talk to Claude Code.

**If something went wrong,** copy the finished server instead:

```bash
cp ../termquote-session-files/src/mcp-server.ts src/
```

## Step 2: connect it to Claude Code

Exit Claude (`/exit`), then in the terminal, inside `termquote/`:

```bash
claude mcp add --scope project termquote -- npx tsx src/mcp-server.ts
```

> **On Windows:** if `/mcp` later shows the server as failed, remove it with `claude mcp remove termquote` and add it again with `cmd /c` in front of `npx`: `claude mcp add --scope project termquote -- cmd /c npx tsx src/mcp-server.ts`. Some Windows setups can't start `npx` directly. On WSL, use the command as written.

| Part | Meaning |
|---|---|
| `claude mcp add` | Add an MCP server to Claude Code |
| `--scope project` | Save it in `.mcp.json` in this project, so everyone who clones the repo gets it |
| `termquote` | The server's name. Its tools appear as `mcp__termquote__get_quotes` and so on |
| `--` | Everything after this is the command that starts the server |
| `npx tsx src/mcp-server.ts` | How Claude Code starts the server |

Open the new `.mcp.json`: it's a few lines of plain configuration.

**Scopes:**

| Scope | Command | Who gets it |
|---|---|---|
| Local (default) | `claude mcp add ...` | Only you, only in this project |
| Project | `claude mcp add --scope project ...` | Everyone on the project, through `.mcp.json` |
| User | `claude mcp add --scope user ...` | Only you, in every project |

**Two kinds of server:** **stdio** runs on your own machine, like this one. **HTTP** is a service someone else hosts, for example `claude mcp add --transport http sentry https://mcp.sentry.dev/mcp`.

## Step 3: check that it's connected

1. Start `claude`. Because the server comes from the project's `.mcp.json`, Claude Code asks whether to trust it. Approve it.
2. Type `/mcp`: `termquote` is connected. Open it to see its two tools.
3. Run `/context all`: `mcp__termquote__get_quotes` and `mcp__termquote__find_lead` are listed. Every connected server costs some context.

## Step 4: use it

**Scenario:** a sales advisor is on a call with a customer, lead L-1042, and needs their options right now.

> *Look up lead L-1042 and compare quotes for them.*

Claude calls `find_lead`, then passes the customer's details to `get_quotes`. Press Ctrl+O to see the tool calls.

**Expected for L-1042** (48, non-smoker, ₹1 crore, 30 years), if you've done every lab so far:

| Insurer | Result |
|---|---|
| Suraksha | ₹39,600 a year, cheapest |
| Nivaran | ₹39,732 |
| Dhruv | ₹40,040 |
| Kavach | Not eligible: 78 at maturity, limit 75 |
| Amrit | Not eligible: 78 at maturity, limit 75 |

The phone comes back as `******1042` and the PAN as `******042J`. Without Dhruv or Amrit, those rows are missing. Without lab 03's fixes, Nivaran shows ₹3,311 and comes first.

**A follow-up:**

> *For lead L-1042, would a 25-year term open up more insurers? Compare.*

At 48 + 25 = 73, Kavach and Amrit no longer decline.

**Notice:** you never told Claude which tool to use. It picked them from their descriptions.

## When not to use MCP

Every connected server adds its tool descriptions to every session (lab 01). So:

- Switch off servers you're not using, in `/mcp`.
- If a good command-line tool exists, such as `gh` for GitHub, it's often cheaper.
- A skill can be cheaper too: only its description is loaded until it's needed.

## Key points

- MCP connects Claude to things outside your code.
- An MCP server is a small program; the official SDK makes one a few dozen lines, and Claude can write it.
- Connect it with `claude mcp add`. Use `--scope project` so your team gets it through `.mcp.json`.
- Write tool descriptions clearly: that's what Claude reads.
- Protect sensitive data inside the server, before it reaches the model.

Next: [06. Hooks](../06-hooks/).
