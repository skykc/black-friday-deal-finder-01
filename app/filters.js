// Search, filter and sort state: one job. The list page owns one Filters
// object; every control writes into it and the list re-renders from it.

import { SORTS } from "./verdict.js";

export const DEFAULT_SORT = "best";

export function emptyFilters() {
  return { query: "", category: "All", store: "All", minDiscount: 0, sort: DEFAULT_SORT };
}

export function matchDeal(d, f) {
  if (f.category !== "All" && d.category !== f.category) return false;
  if (f.store !== "All" && d.store !== f.store) return false;
  const pct = Math.round((1 - d.price / d.was) * 100);
  if (pct < f.minDiscount) return false;
  const q = f.query.trim().toLowerCase();
  if (q !== "" && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
  return true;
}

export function applyFilters(deals, f) {
  const shown = deals.filter((d) => matchDeal(d, f));
  const sort = SORTS[f.sort] ?? SORTS[DEFAULT_SORT];
  return [...shown].sort(sort.fn);
}

export const DISCOUNT_STEPS = [
  { value: 0, label: "Any discount" },
  { value: 20, label: "20% off or more" },
  { value: 40, label: "40% off or more" },
  { value: 50, label: "50% off or more" },
];
