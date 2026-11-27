// Price maths and the verdict signal: one job, used by the list and the detail
// page alike. The discount always comes from the two prices, so the numbers on
// a card can never disagree with each other.

export function usd(n) {
  return `$${Number(n).toLocaleString("en-US", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;
}

export function percentOff(d) {
  return Math.round((1 - d.price / d.was) * 100);
}

export function saved(d) {
  return d.was - d.price;
}

// NEW LOW outranks STRONG outranks FAIR; ties break on the deeper discount.
const VERDICT_RANK = { "NEW LOW": 0, STRONG: 1, FAIR: 2 };

export function verdictRank(d) {
  return VERDICT_RANK[d.verdict] ?? 2;
}

export function verdictClass(d) {
  return d.verdict === "NEW LOW" ? "verdict-low" : d.verdict === "STRONG" ? "verdict-strong" : "verdict-fair";
}

// Best deals first: verdict, then discount, then dollars saved.
export function compareBest(a, b) {
  return verdictRank(a) - verdictRank(b) || percentOff(b) - percentOff(a) || saved(b) - saved(a);
}

export function compareDiscount(a, b) {
  return percentOff(b) - percentOff(a) || saved(b) - saved(a);
}

export function comparePriceLow(a, b) {
  return a.price - b.price;
}

export function comparePriceHigh(a, b) {
  return b.price - a.price;
}

export function compareSaved(a, b) {
  return saved(b) - saved(a);
}

export const SORTS = {
  best: { label: "Best deals first", fn: compareBest },
  discount: { label: "Biggest discount", fn: compareDiscount },
  low: { label: "Lowest price", fn: comparePriceLow },
  high: { label: "Highest price", fn: comparePriceHigh },
  saved: { label: "Most dollars saved", fn: compareSaved },
};
