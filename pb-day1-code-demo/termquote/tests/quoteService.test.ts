import { describe, expect, it } from "vitest";
import { compareQuotes } from "../src/quoteService";
import type { InsurerAdapter, Profile } from "../src/types";

const profile: Profile = { age: 32, smoker: false, coverRupees: 1_00_00_000, termYears: 30 };

// A stand-in insurer that always quotes `premium`, or always declines when premium is null.
function fakeInsurer(id: string, premium: number | null): InsurerAdapter {
  return {
    id,
    name: `Fake ${id}`,
    getQuote: () =>
      premium === null
        ? { ok: false, rejection: { insurerId: id, insurerName: `Fake ${id}`, code: "COVER", reason: "test" } }
        : { ok: true, quote: { insurerId: id, insurerName: `Fake ${id}`, planName: "Plan", annualPremiumPaise: premium } },
  };
}

describe("compareQuotes", () => {
  it("ranks quotes cheapest first", () => {
    const adapters = [fakeInsurer("a", 15_000_00), fakeInsurer("b", 12_000_00), fakeInsurer("c", 13_500_00)];
    const { quotes } = compareQuotes(profile, { adapters });
    expect(quotes.map((q) => q.insurerId)).toEqual(["b", "c", "a"]);
  });

  it("lists insurers that declined separately", () => {
    const adapters = [fakeInsurer("a", 15_000_00), fakeInsurer("b", null)];
    const { quotes, rejections } = compareQuotes(profile, { adapters });
    expect(quotes).toHaveLength(1);
    expect(rejections).toMatchObject([{ insurerId: "b", code: "COVER" }]);
  });

  it("asks every real insurer by default", () => {
    const { quotes, rejections } = compareQuotes(profile);
    expect(quotes.length + rejections.length).toBe(3);
  });
});
