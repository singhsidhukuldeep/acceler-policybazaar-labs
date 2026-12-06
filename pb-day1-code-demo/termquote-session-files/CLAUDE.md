# termquote

Compares term-insurance quotes from several insurers for one customer profile and ranks them cheapest first. TypeScript on Node.js.

## Commands
- `npm run quote -- --age 32 --cover 1cr --term 30`: try the engine
- `npm test`: run tests (Vitest)
- `npm run typecheck`: check types
- Run `npm test` and `npm run typecheck` before saying a change is done.

## Map
- `src/quoteService.ts`: asks every insurer, ranks the quotes
- `src/insurers/`: one adapter per insurer, registered in `src/insurers/index.ts`
- `data/insurers/<id>.json`: a sample response from each insurer's API
- `src/leads.ts`: customer leads, plus `maskPhone()` and `maskPan()`
- `src/money.ts`: paise helpers and `formatINR()`

## House rules
- Money is a whole number of paise (`number`). Never do arithmetic on decimal rupees or `parseFloat` a price. Convert once with `rupeesToPaise()` and format only with `formatINR()`.
- Every quote is an annual premium. If an insurer quotes monthly, quarterly or half-yearly, convert it to annual inside the adapter.
- Never log, print or return a full phone number or PAN. Use `maskPhone()` and `maskPan()`.
- Log with `log()` from `src/log.ts`, never `console.log`. The MCP server talks over stdout, so stray output breaks it.

## Adding an insurer
1. Read its sample in `data/insurers/`.
2. Write the adapter following `src/insurers/suraksha.ts`, and register it in `src/insurers/index.ts`.
3. Add a test in `tests/insurers.test.ts` with a premium you worked out by hand.
4. Run `npm test` and `npm run typecheck`, then `npm run quote -- --age 32 --cover 1cr --term 30` to check the new price looks believable.
