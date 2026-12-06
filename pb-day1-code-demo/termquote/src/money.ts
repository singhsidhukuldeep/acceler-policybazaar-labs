// Money is stored as a whole number of paise (₹1 = 100 paise).

export const PAISE_PER_RUPEE = 100;

export function rupeesToPaise(rupees: number): number {
  return Math.round(rupees * PAISE_PER_RUPEE);
}

// addPercent(10_000, 70) === 17_000
export function addPercent(paise: number, percent: number): number {
  return paise + Math.round((paise * percent) / 100);
}

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

// formatINR(1_430_000) === "₹14,300"
export function formatINR(paise: number): string {
  return inr.format(paise / PAISE_PER_RUPEE);
}
