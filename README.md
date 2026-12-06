# Acceler × Policybazaar Labs

Hands-on labs for the Policybazaar Agentic AI Engineering Program.

## Day 1: [pb-day1-code-demo/](pb-day1-code-demo/)

Everything on Day 1 happens in one small codebase, **[termquote](pb-day1-code-demo/termquote/)**: a term-insurance quote engine that compares prices from several made-up insurers. It starts as an ordinary codebase with no Claude Code setup. Topic by topic, you add what a real team would add to its own repo: a CLAUDE.md, subagents, a skill, an MCP server and hooks.

For each topic, the instructor demos the steps on screen, then you repeat the same steps on your own copy of termquote, following that topic's guide.

| # | Topic | Guide |
|---|---|---|
| 00 | Prompt engineering (post-read, for after the session) | [00-prompt-engineering-post-read/](pb-day1-code-demo/00-prompt-engineering-post-read/) |
| 01 | Context management | [01-context-management/](pb-day1-code-demo/01-context-management/) |
| 02 | CLAUDE.md | [02-claude-md/](pb-day1-code-demo/02-claude-md/) |
| 03 | Subagents | [03-subagents/](pb-day1-code-demo/03-subagents/) |
| 04 | Skills | [04-skills/](pb-day1-code-demo/04-skills/) |
| 05 | MCP | [05-mcp/](pb-day1-code-demo/05-mcp/) |
| 06 | Hooks | [06-hooks/](pb-day1-code-demo/06-hooks/) |
| 07 | Spec-driven development: Database Migration Engine & Risk Analyzer | [07-spec-driven-development/](pb-day1-code-demo/07-spec-driven-development/) |

Do labs 01–06 in order: each one builds on the one before.

### Set up

You need [Claude Code](https://code.claude.com/docs) and Node.js 20 or newer.

```bash
git clone https://github.com/singhsidhukuldeep/acceler-policybazaar-labs.git
cd acceler-policybazaar-labs/pb-day1-code-demo/termquote
npm install
npm run quote -- --age 32 --cover 1cr --term 30
claude
```

Always start `claude` from inside `termquote/`, so the files you add there apply.

### Folders

| Folder | What it's for |
|---|---|
| [`termquote/`](pb-day1-code-demo/termquote/) | The codebase you work on in labs 01–06 |
| [`termquote-session-files/`](pb-day1-code-demo/termquote-session-files/) | Finished versions of every file you add in the labs. If a step goes wrong, the lab guide tells you which file to copy from here |
| `01-…` to `06-…` | One guide per topic (`README.md`): the steps, the exact prompts, and what you should see. Each also has `post-read-extra-sources.md`, with official links for further reading after the session |

To start over at any point, run this inside `termquote/`. It removes everything the labs added:

```bash
git restore . && git clean -fd
```

### Earlier versions of the labs

Before termquote, labs 01–06 each used a separate sample codebase (camera surveillance, an MCP chat app, e-commerce queries). Those versions are kept on the [`starting-old`](https://github.com/singhsidhukuldeep/acceler-policybazaar-labs/tree/starting-old) branch.
