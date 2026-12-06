# termquote

Compares term-insurance prices from several insurers. You give it what the customer wants (age, smoker or not, cover, policy term). It asks every insurer for a quote and lists them cheapest first, along with the insurers that declined and why.

All insurers, plans, rates and customers in this project are made up.

## Run it

Needs Node.js 20 or newer.

```bash
npm install
npm run quote -- --age 32 --cover 1cr --term 30
npm run quote -- --age 40 --cover 50l --term 25 --smoker
npm run quote -- --lead L-1042
```

| Command | What it does |
|---|---|
| `npm run quote -- ...` | Prints a quote comparison |
| `npm test` | Runs the tests |
| `npm run typecheck` | Checks the TypeScript |
| `npm run mcp` | Starts the MCP server (Claude Code normally starts it for you) |

## What's where

```
src/
  types.ts            Profile, Quote, InsurerAdapter
  quoteService.ts     asks every insurer and ranks the quotes
  insurers/           one file per insurer, all registered in index.ts
  leads.ts            customer leads
  money.ts            paise helpers and ₹ formatting
  log.ts              log lines (to stderr)
  cli.ts              the `npm run quote` command
  mcp-server.ts       the quote engine as MCP tools
data/
  insurers/           a sample response from each insurer's API
  leads.json          customer leads
logs/quotes.log       a morning of logs from the quote service
tests/
```
