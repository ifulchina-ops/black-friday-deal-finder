// Filtering and sorting for the deal list. Pure functions over the deal
// array, so the list view can re-render on every keystroke or chip tap
// without touching the data.
//
// State shape the toolbar keeps:
//   { query, category, store, minOff, sort }
// Sorts: "discount" (biggest % off first), "saving" (most dollars saved),
// "price" (lowest sale price first), "verdict" (best verdict first,
// then biggest discount).

import { percentOff, saved } from "./format.js";

export const CATEGORIES = [
  "Audio",
  "Computing",
  "TV & Home Theatre",
  "Smart home",
  "Home",
  "Kitchen",
  "Toys",
  "Fashion",
];

const VERDICT_RANK = { "new-low": 0, strong: 1, good: 2, routine: 3 };

export function allStores(deals) {
  return [...new Set(deals.map((d) => d.store))].sort();
}

export function filterDeals(deals, state) {
  const q = state.query.trim().toLowerCase();
  return deals.filter((d) => {
    if (state.category !== "All" && d.category !== state.category) return false;
    if (state.store !== "All" && d.store !== state.store) return false;
    if (state.minOff > 0 && percentOff(d) < state.minOff) return false;
    if (q !== "" && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    return true;
  });
}

export function sortDeals(deals, sort) {
  const list = [...deals];
  switch (sort) {
    case "saving":
      return list.sort((a, b) => saved(b) - saved(a) || percentOff(b) - percentOff(a));
    case "price":
      return list.sort((a, b) => a.price - b.price || percentOff(b) - percentOff(a));
    case "verdict":
      return list.sort(
        (a, b) => VERDICT_RANK[a.verdict] - VERDICT_RANK[b.verdict] || percentOff(b) - percentOff(a),
      );
    case "discount":
    default:
      return list.sort((a, b) => percentOff(b) - percentOff(a) || saved(b) - saved(a));
  }
}

// One-line summary numbers for the stats strip.
export function stats(deals) {
  const offs = deals.map(percentOff);
  return {
    count: deals.length,
    stores: allStores(deals).length,
    bestOff: Math.max(...offs),
    avgOff: Math.round(offs.reduce((a, b) => a + b, 0) / offs.length),
    totalSaved: deals.reduce((a, d) => a + saved(d), 0),
  };
}
