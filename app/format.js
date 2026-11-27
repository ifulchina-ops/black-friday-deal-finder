// Small formatting helpers shared by the views: money, discounts, dates
// and HTML escaping. No network, no dependencies.

export const escape = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export const usd = (n) =>
  `$${Number(n).toLocaleString("en-US", { maximumFractionDigits: 2, minimumFractionDigits: Number.isInteger(n) ? 0 : 2 })}`;

export const percentOff = (d) => Math.round((1 - d.price / d.was) * 100);

export const saved = (d) => d.was - d.price;

// "27 Nov 2026, 07:12 UTC" — the check time as the finder recorded it.
export const day = (iso) => {
  const d = new Date(iso);
  return (
    d.toLocaleString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: "UTC",
    }) + " UTC"
  );
};

// Short "27 Nov" form for card footers.
export const shortDay = (iso) => {
  const d = new Date(iso);
  return d.toLocaleString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
};
