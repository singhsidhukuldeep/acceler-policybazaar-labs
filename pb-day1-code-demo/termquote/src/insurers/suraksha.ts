import { readFileSync } from "node:fs";
import { addPercent } from "../money";
import type { InsurerAdapter, Profile, QuoteResult } from "../types";

// Shape of Suraksha's API response (sample saved in data/insurers/suraksha.json).
interface SurakshaResponse {
  insurer: string;
  plan: string;
  annualRatePerLakhPaise: { minAge: number; maxAge: number; rate: number }[];
  smokerLoadingPercent: number;
  termLoadingPercentPerYearOver20: number;
  eligibility: {
    minEntryAge: number;
    maxEntryAge: number;
    maxMaturityAge: number;
    minCoverRupees: number;
    maxCoverRupees: number;
  };
}

const response: SurakshaResponse = JSON.parse(
  readFileSync(new URL("../../data/insurers/suraksha.json", import.meta.url), "utf8"),
);

const LAKH = 1_00_000;

function reject(code: string, reason: string): QuoteResult {
  return { ok: false, rejection: { insurerId: "suraksha", insurerName: response.insurer, code, reason } };
}

export const suraksha: InsurerAdapter = {
  id: "suraksha",
  name: response.insurer,

  getQuote(profile: Profile): QuoteResult {
    const rules = response.eligibility;
    const maturityAge = profile.age + profile.termYears;

    if (profile.age < rules.minEntryAge || profile.age > rules.maxEntryAge) {
      return reject("ENTRY_AGE", `Entry age must be ${rules.minEntryAge}-${rules.maxEntryAge}`);
    }
    if (maturityAge > rules.maxMaturityAge) {
      return reject("MAX_MATURITY_AGE", `Age at maturity would be ${maturityAge}; limit is ${rules.maxMaturityAge}`);
    }
    if (profile.coverRupees < rules.minCoverRupees || profile.coverRupees > rules.maxCoverRupees) {
      return reject("COVER", `Cover must be ₹${rules.minCoverRupees}-₹${rules.maxCoverRupees}`);
    }

    const band = response.annualRatePerLakhPaise.find((b) => profile.age >= b.minAge && profile.age <= b.maxAge);
    if (!band) return reject("ENTRY_AGE", `No rate for age ${profile.age}`);

    let premium = Math.round((profile.coverRupees * band.rate) / LAKH);
    if (profile.smoker) premium = addPercent(premium, response.smokerLoadingPercent);
    const yearsOver20 = Math.max(0, profile.termYears - 20);
    premium = addPercent(premium, yearsOver20 * response.termLoadingPercentPerYearOver20);

    return {
      ok: true,
      quote: { insurerId: "suraksha", insurerName: response.insurer, planName: response.plan, annualPremiumPaise: premium },
    };
  },
};
