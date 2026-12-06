---
name: add-insurer
description: Adds a new insurer to the quote engine, from its sample API response in data/insurers/ to a registered, tested adapter. Use when asked to add, integrate or onboard an insurer.
---

# Add an insurer

Follow these steps in order. `<id>` is the insurer's file name in `data/insurers/`, for example `amrit`.

1. **Read the sample.** Open `data/insurers/<id>.json` and note:
   - how rates are given (per ₹1 lakh, per ₹10 lakh, per ₹1,000; rupees or paise)
   - how often the premium is paid (annual, half-yearly, quarterly, monthly)
   - the smoker loading, term loading and eligibility limits

2. **Write the adapter** at `src/insurers/<id>.ts`, following `src/insurers/suraksha.ts`:
   - Describe the response with an interface, then load the JSON the same way.
   - Check entry age, age at maturity and cover limits first, and return a rejection with a clear reason.
   - Work in whole paise from the start. Use `addPercent()` from `src/money.ts` for loadings.
   - Convert the premium to annual: half-yearly × 2, quarterly × 4, monthly × 12.

3. **Register it** in `src/insurers/index.ts`.

4. **Test it** in `tests/insurers.test.ts`:
   - Price the profile 32, non-smoker, ₹1 crore, 30 years. Work the number out by hand first and write the working in a comment.
   - Add one rejection test for its tightest limit.

5. **Check it:**
   - `npm test` and `npm run typecheck` pass.
   - `npm run quote -- --age 32 --cover 1cr --term 30` shows the new insurer with a believable annual premium. For ₹1 crore at age 32, every insurer should land roughly between ₹12,000 and ₹17,000.

Finish with the CLI output and the hand-worked premium.
