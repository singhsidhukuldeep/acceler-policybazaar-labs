// Prints a quote comparison in the terminal.
//
//   npm run quote -- --age 32 --cover 1cr --term 30
//   npm run quote -- --age 40 --cover 50l --term 25 --smoker
//   npm run quote -- --lead L-1042

import { parseArgs } from "node:util";
import { findLead } from "./leads";
import { formatINR, rupeesToPaise } from "./money";
import { compareQuotes } from "./quoteService";
import type { Profile } from "./types";

const USAGE = `Usage:
  npm run quote -- --age 32 --cover 1cr --term 30 [--smoker]
  npm run quote -- --lead L-1042`;

function fail(message: string): never {
  console.error(`${message}\n\n${USAGE}`);
  process.exit(1);
}

// "1cr" → 1,00,00,000   "50l" → 50,00,000   "7500000" → 75,00,000
function parseCover(text: string): number {
  const match = /^(\d+(?:\.\d+)?)\s*(cr|l)?$/i.exec(text.trim());
  if (!match) fail(`Cannot read cover "${text}". Try 1cr, 50l or 7500000.`);
  const unit = match[2]?.toLowerCase();
  const multiplier = unit === "cr" ? 1_00_00_000 : unit === "l" ? 1_00_000 : 1;
  return Math.round(parseFloat(match[1]) * multiplier);
}

function parseWholeNumber(name: string, text: string | undefined): number {
  const value = Number(text);
  if (!text || !Number.isInteger(value) || value <= 0) fail(`--${name} must be a whole number.`);
  return value;
}

const { values } = parseArgs({
  options: {
    lead: { type: "string" },
    age: { type: "string" },
    cover: { type: "string" },
    term: { type: "string" },
    smoker: { type: "boolean", default: false },
  },
});

let profile: Profile;
let heading: string;

if (values.lead) {
  const lead = findLead(values.lead);
  if (!lead) fail(`No lead with id ${values.lead}.`);
  profile = lead;
  heading = `Lead ${lead.id}`;
} else {
  if (!values.cover) fail("--cover is required.");
  profile = {
    age: parseWholeNumber("age", values.age),
    smoker: values.smoker,
    coverRupees: parseCover(values.cover),
    termYears: parseWholeNumber("term", values.term),
  };
  heading = "Quote request";
}

const { quotes, rejections } = compareQuotes(profile, { leadId: values.lead });

console.log(`\n${heading}`);
console.log(
  `Age ${profile.age} · ${profile.smoker ? "smoker" : "non-smoker"} · ` +
    `cover ${formatINR(rupeesToPaise(profile.coverRupees))} · ${profile.termYears} years\n`,
);

if (quotes.length === 0) console.log("  No insurer can cover this profile.");
quotes.forEach((q, i) => {
  console.log(
    `  ${i + 1}. ${q.insurerName.padEnd(18)} ${q.planName.padEnd(24)} ${formatINR(q.annualPremiumPaise).padStart(10)} / year`,
  );
});

if (rejections.length > 0) {
  console.log("\nNot eligible");
  for (const r of rejections) console.log(`  ${r.insurerName}: ${r.reason}`);
}
console.log();
