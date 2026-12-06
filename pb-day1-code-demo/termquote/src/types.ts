// What the customer wants to buy.
export interface Profile {
  age: number;
  smoker: boolean;
  coverRupees: number; // sum assured, e.g. 1_00_00_000 for ₹1 crore
  termYears: number;
}

// One insurer's price for that profile.
export interface Quote {
  insurerId: string;
  insurerName: string;
  planName: string;
  annualPremiumPaise: number;
}

// An insurer that will not cover this profile, and why.
export interface Rejection {
  insurerId: string;
  insurerName: string;
  code: string;
  reason: string;
}

export type QuoteResult = { ok: true; quote: Quote } | { ok: false; rejection: Rejection };

// Every insurer integration in src/insurers/ implements this.
export interface InsurerAdapter {
  id: string;
  name: string;
  getQuote(profile: Profile): QuoteResult;
}
