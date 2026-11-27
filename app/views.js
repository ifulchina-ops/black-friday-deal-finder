// HTML for each page, built from the deal data. Every value that came
// from the data is escaped before it goes into the page.
//
//   list(deals, state, meta)   the finder: stats, toolbar, cards
//   card(d)                     one deal card
//   detail(d, similar)          one deal, with the evidence behind it
//   about()                     how the finder checks its deals
//   missing()                   unknown deal id

import { day, escape, percentOff, saved, shortDay, usd } from "./format.js";
import { CATEGORIES, allStores, stats } from "./filters.js";

const VERDICT_LABEL = {
  "new-low": "New low",
  strong: "Strong deal",
  good: "Good price",
  routine: "Routine sale",
};

function verdictBadge(d) {
  return `<span class="verdict ${escape(d.verdict)}">${escape(VERDICT_LABEL[d.verdict] ?? d.verdict)}</span>`;
}

function priceLine(d) {
  return `<p class="price-line"><span class="price">${usd(d.price)}</span>
    <span class="was">${usd(d.was)}</span>
    <span class="off">${percentOff(d)}% off</span>
    <span class="save">Save ${usd(saved(d))}</span></p>`;
}

export function card(d) {
  return `<li class="deal-card">
    <h2><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h2>
    <p class="meta"><span class="store">${escape(d.store)}</span> &middot; ${escape(d.category)}</p>
    ${priceLine(d)}
    ${verdictBadge(d)}
    <p class="evidence">${escape(d.evidence)}</p>
    <div class="card-foot">
      <a class="store-btn" href="${escape(d.url)}" target="_blank" rel="noopener">View at ${escape(d.store)} &nearr;</a>
      <a class="details-link" href="#/deal/${encodeURIComponent(d.id)}">Why it&rsquo;s a deal</a>
      <span class="checked">Checked ${shortDay(d.checked)} 2026</span>
    </div>
  </li>`;
}

function toolbar(state, deals) {
  const stores = allStores(deals);
  const chips = ["All", ...CATEGORIES]
    .map(
      (c) =>
        `<button type="button" class="chip" data-category="${escape(c)}" aria-pressed="${state.category === c}">${escape(c)}</button>`,
    )
    .join("");
  const storeOptions = ["All", ...stores]
    .map((s) => `<option value="${escape(s)}"${state.store === s ? " selected" : ""}>${escape(s)}</option>`)
    .join("");
  return `<div class="toolbar">
    <div class="row">
      <input type="search" id="q" placeholder="Search deals, stores, categories&hellip;" value="${escape(state.query)}" aria-label="Search deals">
      <label>Store <select id="store">${storeOptions}</select></label>
      <label>Min. discount <select id="minoff">
        <option value="0"${state.minOff === 0 ? " selected" : ""}>Any</option>
        <option value="25"${state.minOff === 25 ? " selected" : ""}>25% off or more</option>
        <option value="40"${state.minOff === 40 ? " selected" : ""}>40% off or more</option>
        <option value="50"${state.minOff === 50 ? " selected" : ""}>50% off or more</option>
      </select></label>
      <label>Sort <select id="sort">
        <option value="discount"${state.sort === "discount" ? " selected" : ""}>Biggest discount</option>
        <option value="saving"${state.sort === "saving" ? " selected" : ""}>Most dollars saved</option>
        <option value="price"${state.sort === "price" ? " selected" : ""}>Lowest price</option>
        <option value="verdict"${state.sort === "verdict" ? " selected" : ""}>Best verdict first</option>
      </select></label>
    </div>
    <div class="chips">${chips}</div>
  </div>`;
}

export function list(deals, shown, state) {
  const s = stats(deals);
  const countLine =
    shown.length === deals.length
      ? `<b>${deals.length} deals</b> from ${s.stores} stores`
      : `<b>${shown.length} of ${deals.length} deals</b> match your filters`;
  return `<section class="stats" aria-label="Deal summary">
    <div class="stat"><b>${s.count}</b><span>verified deals</span></div>
    <div class="stat"><b>${s.stores}</b><span>stores</span></div>
    <div class="stat"><b>${s.bestOff}%</b><span>biggest discount</span></div>
    <div class="stat"><b>${s.avgOff}%</b><span>average discount</span></div>
  </section>
  ${toolbar(state, deals)}
  <p class="result-line">${countLine} &middot; All prices checked 27 Nov 2026. Confirm at checkout — Black Friday prices move.</p>
  ${
    shown.length === 0
      ? `<p>No deal matches. Try a different search or clear the filters.</p>`
      : `<ul class="deals">${shown.map(card).join("")}</ul>`
  }`;
}

export function detail(d, similar) {
  const alsoAt =
    d.alsoAt && d.alsoAt.length > 0
      ? `<dt>Also at</dt><dd>${d.alsoAt
          .map((a) => `${escape(a.store)} ${usd(a.price)}`)
          .join(" &middot; ")}</dd>`
      : "";
  const note = d.note ? `<dt>To get it</dt><dd>${escape(d.note)}</dd>` : "";
  return `<article class="detail">
    <p><a class="back-link" href="#/">&larr; All deals</a></p>
    <h1>${escape(d.title)}</h1>
    <p class="meta"><span class="store">${escape(d.store)}</span> &middot; ${escape(d.category)}</p>
    ${priceLine(d)}
    ${verdictBadge(d)}
    <dl class="facts">
      <dt>Store</dt><dd>${escape(d.store)}</dd>
      <dt>Category</dt><dd>${escape(d.category)}</dd>
      <dt>Sale price</dt><dd>${usd(d.price)}</dd>
      <dt>Usual price</dt><dd>${usd(d.was)}</dd>
      <dt>You save</dt><dd>${usd(saved(d))} (${percentOff(d)}%)</dd>
      <dt>Checked</dt><dd>${day(d.checked)}</dd>
      <dt>Read in</dt><dd>${escape(d.source)}</dd>
      ${alsoAt}
      ${note}
    </dl>
    <section class="why">
      <h2>Why it&rsquo;s a deal</h2>
      <p>${escape(d.evidence)}</p>
    </section>
    <p><a class="store-btn" href="${escape(d.url)}" target="_blank" rel="noopener">View at ${escape(d.store)} &nearr;</a></p>
    ${
      similar.length > 0
        ? `<section class="similar"><h2>More ${escape(d.category)} deals</h2>
          <ul class="deals">${similar.map(card).join("")}</ul></section>`
        : ""
    }
  </article>`;
}

export function about() {
  return `<article class="about">
    <p><a class="back-link" href="#/">&larr; All deals</a></p>
    <h1>About this finder</h1>
    <p>DealHound lists Black Friday and Cyber Monday deals its maker found and checked on 27 November 2026. Nothing here is a guess: every deal names the store, the sale price, the usual price, the discount, the moment the price was checked, and where the price was read.</p>
    <h2>The verdict on each deal</h2>
    <ul>
      <li><strong>New low</strong> — the lowest price the deal sources report for this product, ever.</li>
      <li><strong>Strong deal</strong> — a deep cut (usually 40% or more) on a product that rarely goes this low.</li>
      <li><strong>Good price</strong> — a solid discount, but not the cheapest the product has been.</li>
      <li><strong>Routine sale</strong> — a small cut, or a price the product hits often. Listed so you can see it for what it is.</li>
    </ul>
    <h2>What to watch for</h2>
    <p>Prices move all day on Black Friday and stock runs out. A price checked this morning can be gone by the afternoon — always confirm the price at checkout, and never trust a discount without the usual price beside it.</p>
  </article>`;
}

export function missing() {
  return `<h1>Not found</h1>
  <p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
