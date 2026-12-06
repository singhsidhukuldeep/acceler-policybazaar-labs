import { readFileSync } from "node:fs";
import type { InsurerAdapter, Profile, QuoteResult } from "../types";

// Shape of Kavach's API response (sample saved in data/insurers/kavach.json).
interface KavachResponse {
  carrier: string;
  product: string;
  pricing: {
    unit: string;
    annual_rates_inr: { age_from: number; age_to: number; rate: string }[];
    tobacco_loading: string;
    term_loading_per_year_above_20: string;
  };
  underwriting: {
    entry_age: [number, number];
    max_maturity_age: number;
    sum_assured_inr: [number, number];
  };
}

const response: KavachResponse = JSON.parse(
  readFileSync(new URL("../../data/insurers/kavach.json", import.meta.url), "utf8"),
);

function reject(code: string, reason: string): QuoteResult {
  return { ok: false, rejection: { insurerId: "kavach", insurerName: response.carrier, code, reason } };
}

export const kavach: InsurerAdapter = {
  id: "kavach",
  name: response.carrier,

  getQuote(profile: Profile): QuoteResult {
    const [minAge, maxAge] = response.underwriting.entry_age;
    const [minCover, maxCover] = response.underwriting.sum_assured_inr;
    const maxMaturity = response.underwriting.max_maturity_age;
    const maturityAge = profile.age + profile.termYears;

    if (profile.age < minAge || profile.age > maxAge) {
      return reject("ENTRY_AGE", `Entry age must be ${minAge}-${maxAge}`);
    }
    if (maturityAge > maxMaturity) {
      return reject("MAX_MATURITY_AGE", `Age at maturity would be ${maturityAge}; limit is ${maxMaturity}`);
    }
    if (profile.coverRupees < minCover || profile.coverRupees > maxCover) {
      return reject("COVER", `Cover must be ₹${minCover}-₹${maxCover}`);
    }

    const band = response.pricing.annual_rates_inr.find((b) => profile.age >= b.age_from && profile.age <= b.age_to);
    if (!band) return reject("ENTRY_AGE", `No rate for age ${profile.age}`);

    let premiumRupees = (profile.coverRupees / 1000) * parseFloat(band.rate);
    if (profile.smoker) {
      premiumRupees = premiumRupees * (1 + parseFloat(response.pricing.tobacco_loading));
    }
    const yearsOver20 = Math.max(0, profile.termYears - 20);
    premiumRupees = premiumRupees * (1 + yearsOver20 * parseFloat(response.pricing.term_loading_per_year_above_20));

    return {
      ok: true,
      quote: {
        insurerId: "kavach",
        insurerName: response.carrier,
        planName: response.product,
        annualPremiumPaise: Math.round(premiumRupees * 100),
      },
    };
  },
};
