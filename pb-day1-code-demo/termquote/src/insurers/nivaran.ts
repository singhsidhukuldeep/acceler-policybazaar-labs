import { readFileSync } from "node:fs";
import type { InsurerAdapter, Profile, QuoteResult } from "../types";

// Shape of Nivaran's API response (sample saved in data/insurers/nivaran.json).
interface NivaranResponse {
  company: string;
  plan_name: string;
  premium_frequency: string;
  rate_unit: string;
  rates: Record<string, number>; // "31-35": paise per ₹1 lakh of cover
  smoker_multiplier_percent: number;
  term_loading_percent_per_year_over_20: number;
  limits: {
    max_entry_age: number;
    max_maturity_age: number;
    min_cover_rupees: number;
  };
}

const response: NivaranResponse = JSON.parse(
  readFileSync(new URL("../../data/insurers/nivaran.json", import.meta.url), "utf8"),
);

const LAKH = 1_00_000;

function reject(code: string, reason: string): QuoteResult {
  return { ok: false, rejection: { insurerId: "nivaran", insurerName: response.company, code, reason } };
}

function rateForAge(age: number): number | undefined {
  for (const [range, rate] of Object.entries(response.rates)) {
    const [from, to] = range.split("-").map(Number);
    if (age >= from && age <= to) return rate;
  }
  return undefined;
}

export const nivaran: InsurerAdapter = {
  id: "nivaran",
  name: response.company,

  getQuote(profile: Profile): QuoteResult {
    const limits = response.limits;
    const maturityAge = profile.age + profile.termYears;

    if (profile.age > limits.max_entry_age) {
      return reject("ENTRY_AGE", `Maximum entry age is ${limits.max_entry_age}`);
    }
    if (maturityAge > limits.max_maturity_age) {
      return reject("MAX_MATURITY_AGE", `Age at maturity would be ${maturityAge}; limit is ${limits.max_maturity_age}`);
    }
    if (profile.coverRupees < limits.min_cover_rupees) {
      return reject("COVER", `Minimum cover is ₹${limits.min_cover_rupees}`);
    }

    const rate = rateForAge(profile.age);
    if (rate === undefined) return reject("ENTRY_AGE", `No rate for age ${profile.age}`);

    let premium = Math.round((profile.coverRupees * rate) / LAKH);
    if (profile.smoker) premium = Math.round((premium * response.smoker_multiplier_percent) / 100);
    const yearsOver20 = Math.max(0, profile.termYears - 20);
    premium = premium + Math.round((premium * yearsOver20 * response.term_loading_percent_per_year_over_20) / 100);

    return {
      ok: true,
      quote: {
        insurerId: "nivaran",
        insurerName: response.company,
        planName: response.plan_name,
        annualPremiumPaise: premium,
      },
    };
  },
};
