import { describe, expect, it } from "vitest";
import { kavach } from "../src/insurers/kavach";
import { nivaran } from "../src/insurers/nivaran";
import { suraksha } from "../src/insurers/suraksha";
import type { Profile } from "../src/types";

// 32-year-old non-smoker, ₹1 crore cover, 30-year term
const typical: Profile = { age: 32, smoker: false, coverRupees: 1_00_00_000, termYears: 30 };

describe("suraksha", () => {
  it("prices the typical profile", () => {
    // ₹130 per lakh × 100 lakh = ₹13,000, +10% for 10 years over a 20-year term
    expect(suraksha.getQuote(typical)).toMatchObject({ ok: true, quote: { annualPremiumPaise: 14_300_00 } });
  });

  it("adds the smoker loading", () => {
    // ₹13,000 + 70% = ₹22,100, then +10% for the term
    const result = suraksha.getQuote({ ...typical, smoker: true });
    expect(result).toMatchObject({ ok: true, quote: { annualPremiumPaise: 24_310_00 } });
  });

  it("declines when the customer would be over 85 at maturity", () => {
    const result = suraksha.getQuote({ ...typical, age: 60, termYears: 30 });
    expect(result).toMatchObject({ ok: false, rejection: { code: "MAX_MATURITY_AGE" } });
  });
});

describe("kavach", () => {
  it("prices the typical profile", () => {
    // ₹1.24 per ₹1,000 × 10,000 = ₹12,400, +12% for the term
    expect(kavach.getQuote(typical)).toMatchObject({ ok: true, quote: { annualPremiumPaise: 13_888_00 } });
  });

  it("declines when the customer would be over 75 at maturity", () => {
    const result = kavach.getQuote({ ...typical, age: 48, termYears: 30 });
    expect(result).toMatchObject({ ok: false, rejection: { code: "MAX_MATURITY_AGE" } });
  });
});

describe("nivaran", () => {
  it("quotes the typical profile", () => {
    expect(nivaran.getQuote(typical)).toMatchObject({ ok: true, quote: { insurerId: "nivaran" } });
  });

  it("declines customers older than 60", () => {
    const result = nivaran.getQuote({ ...typical, age: 61, termYears: 10 });
    expect(result).toMatchObject({ ok: false, rejection: { code: "ENTRY_AGE" } });
  });
});
