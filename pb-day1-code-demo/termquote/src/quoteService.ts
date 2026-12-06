import { insurers } from "./insurers";
import { log } from "./log";
import type { InsurerAdapter, Profile, Quote, Rejection } from "./types";

export interface Comparison {
  profile: Profile;
  quotes: Quote[]; // cheapest first
  rejections: Rejection[];
}

interface Options {
  leadId?: string;
  adapters?: InsurerAdapter[];
}

// Asks every insurer for a quote and ranks the results, cheapest first.
export function compareQuotes(profile: Profile, { leadId, adapters = insurers }: Options = {}): Comparison {
  const lead: Record<string, string> = leadId ? { lead: leadId } : {};
  log("INFO", "quote.request", {
    ...lead,
    age: profile.age,
    smoker: profile.smoker,
    cover: profile.coverRupees,
    term: profile.termYears,
  });

  const quotes: Quote[] = [];
  const rejections: Rejection[] = [];

  for (const adapter of adapters) {
    const result = adapter.getQuote(profile);
    if (result.ok) {
      quotes.push(result.quote);
      log("INFO", "quote.response", { ...lead, insurer: adapter.id, premium_paise: result.quote.annualPremiumPaise });
    } else {
      rejections.push(result.rejection);
      log("WARN", "quote.rejected", { ...lead, insurer: adapter.id, reason: result.rejection.code });
    }
  }

  quotes.sort((a, b) => a.annualPremiumPaise - b.annualPremiumPaise);
  return { profile, quotes, rejections };
}
