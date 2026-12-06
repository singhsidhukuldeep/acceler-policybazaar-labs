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

### What `npm run quote -- --age 32 --cover 1cr --term 30` means

It asks: "What would term insurance cost a 32-year-old who wants ₹1 crore of cover for 30 years?"

| Part | Meaning |
|---|---|
| `npm run quote` | Runs the `quote` script from `package.json`, which runs `src/cli.ts` |
| `--` | Everything after this goes to the app, not to npm |
| `--age 32` | The customer's age |
| `--cover 1cr` | Cover of ₹1 crore. `50l` means ₹50 lakh, or give the full number, e.g. `10000000` |
| `--term 30` | Policy term in years |
| `--smoker` | Optional. Add it if the customer uses tobacco |
| `--lead L-1042` | Use a saved customer's details from `data/leads.json` instead of typing them |

It prints one line per insurer with the yearly premium, cheapest first, then any insurers that declined and why. The lines starting with a timestamp are the app's own log output.

| Command | What it does |
|---|---|
| `npm run quote -- ...` | Prints a quote comparison |
| `npm test` | Runs the tests |
| `npm run typecheck` | Checks the TypeScript |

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
data/
  insurers/           a sample response from each insurer's API
  leads.json          customer leads
logs/quotes.log       a morning of logs from the quote service
tests/
```
