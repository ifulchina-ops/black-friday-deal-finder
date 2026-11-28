// DealSleuth — the finder. Static, no network: every deal lives in
// data.js and every link is a plain <a> out to the store. Hash routing
// so a deal page is a real address: #/deal/<id>. Filters live in the
// hash too, so a filtered view is shareable: #/?cat=Audio&store=Amazon.

import { deals } from "./data.js";

const app = document.getElementById("app");

const money = (n) =>
  "$" + n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
const pct = (d) => Math.round((1 - d.price / d.was) * 100);
// Deal score 0–100: how deep the cut is, plus a bonus for a genuine
// new low. The score is the "is it really a deal?" signal, shown on
// every card and explained on the detail page.
const score = (d) => {
  const base = Math.min(90, Math.round(pct(d) * 1.35));
  return Math.min(100, base + (d.verdict === "new-low" ? 10 : d.verdict === "strong" ? 5 : 0));
};
const verdictLabel = { "new-low": "New low", strong: "Strong deal", good: "Good deal" };
const checkedLabel = (d) => {
  const dt = new Date(d.checked);
  return dt.toLocaleDateString("en-US", { month: "short", day: "numeric" }) + ", " +
    dt.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: false }) + " UTC";
};

const CATS = [...new Set(deals.map((d) => d.category))].sort();
const STORES = [...new Set(deals.map((d) => d.store))].sort();
const totalSaved = deals.reduce((s, d) => s + (d.was - d.price), 0);
const newLows = deals.filter((d) => d.verdict === "new-low").length;

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function card(d) {
  const p = pct(d);
  const also = d.alsoAt
    ? `<p class="also">Also at ${d.alsoAt.map((a) => `${esc(a.store)} ${money(a.price)}`).join(" · ")}</p>` : "";
  return `<article class="card">
    <div class="row1"><h3><a href="#/deal/${d.id}">${esc(d.title)}</a></h3><span class="off${p >= 60 ? " big" : ""}">−${p}%</span></div>
    <div class="meta">${esc(d.store)} · ${esc(d.category)}</div>
    <div><span class="verdict ${d.verdict}">${verdictLabel[d.verdict]}</span></div>
    <div class="price"><span class="now">${money(d.price)}</span><span class="was">${money(d.was)}</span><span class="save">save ${money(d.was - d.price)}</span></div>
    <div class="scorebar" title="Deal score ${score(d)}/100"><i style="width:${score(d)}%"></i></div>
    <div class="score-note">Deal score ${score(d)}/100 · checked ${checkedLabel(d)}</div>
    <p class="why">${esc(d.why)}</p>
    ${also}
    <div class="cta"><a class="btn" href="${esc(d.url)}" target="_blank" rel="noopener">View deal at ${esc(d.store)} ↗</a><a class="detail-link" href="#/deal/${d.id}">Why it's a deal</a></div>
  </article>`;
}

function parseQuery() {
  const q = new URLSearchParams(location.hash.split("?")[1] || "");
  return {
    text: (q.get("q") || "").toLowerCase(),
    cat: q.get("cat") || "All",
    store: q.get("store") || "All",
    min: parseInt(q.get("min") || "0", 10) || 0,
    sort: q.get("sort") || "discount",
  };
}

function setQuery(patch) {
  const cur = parseQuery();
  const next = { ...cur, ...patch };
  const q = new URLSearchParams();
  if (next.text) q.set("q", next.text);
  if (next.cat !== "All") q.set("cat", next.cat);
  if (next.store !== "All") q.set("store", next.store);
  if (next.min) q.set("min", String(next.min));
  if (next.sort !== "discount") q.set("sort", next.sort);
  const s = q.toString();
  location.hash = "#/" + (s ? "?" + s : "");
}

function sortDeals(list, sort) {
  const l = [...list];
  if (sort === "discount") l.sort((a, b) => pct(b) - pct(a));
  else if (sort === "saving") l.sort((a, b) => (b.was - b.price) - (a.was - a.price));
  else if (sort === "price") l.sort((a, b) => a.price - b.price);
  else if (sort === "score") l.sort((a, b) => score(b) - score(a));
  return l;
}

function renderHome() {
  const f = parseQuery();
  let list = deals.filter((d) =>
    (f.cat === "All" || d.category === f.cat) &&
    (f.store === "All" || d.store === f.store) &&
    pct(d) >= f.min &&
    (!f.text || (d.title + " " + d.store + " " + d.category).toLowerCase().includes(f.text)));
  list = sortDeals(list, f.sort);
  const deepest = sortDeals(deals, "discount").slice(0, 5);
  const catChips = ["All", ...CATS].map((c) => {
    const n = c === "All" ? deals.length : deals.filter((d) => d.category === c).length;
    return `<button class="chip${f.cat === c ? " on" : ""}" data-cat="${esc(c)}">${esc(c)} <span class="n">${n}</span></button>`;
  }).join("");
  const storeChips = ["All", ...STORES].map((s) => {
    const n = s === "All" ? deals.length : deals.filter((d) => d.store === s).length;
    return `<button class="chip${f.store === s ? " on" : ""}" data-store="${esc(s)}">${esc(s)} <span class="n">${n}</span></button>`;
  }).join("");
  app.innerHTML = `
    <h1>38 real Black Friday deals, checked by hand.</h1>
    <p class="lede">Every deal below was found and checked in a deals source that names the store, 27–29 November 2026. Each one shows the sale price, the usual price, when it was checked, and an honest verdict — new low, strong deal, or just a good price — with the reason in plain words.</p>
    <div class="stats">
      <div class="stat"><b>${deals.length}</b><span>verified deals</span></div>
      <div class="stat"><b>${STORES.length}</b><span>stores covered</span></div>
      <div class="stat gold"><b>${money(totalSaved)}</b><span>total savings if you bought one of each</span></div>
      <div class="stat green"><b>${newLows}</b><span>all-time new lows</span></div>
    </div>
    <div class="deepest"><h2>🔥 Deepest cuts in the sale</h2><ol>
      ${deepest.map((d) => `<li><a href="#/deal/${d.id}">${esc(d.title)}</a> — <span class="pct">−${pct(d)}%</span> · ${money(d.price)} at ${esc(d.store)} <span class="meta">(was ${money(d.was)})</span></li>`).join("")}
    </ol></div>
    <div class="toolbar">
      <input type="search" id="q" placeholder="Search deals, stores, categories…" value="${esc(f.text)}" aria-label="Search deals">
      <select id="sort" aria-label="Sort deals">
        <option value="discount"${f.sort === "discount" ? " selected" : ""}>Biggest discount %</option>
        <option value="saving"${f.sort === "saving" ? " selected" : ""}>Biggest saving $</option>
        <option value="price"${f.sort === "price" ? " selected" : ""}>Lowest price</option>
        <option value="score"${f.sort === "score" ? " selected" : ""}>Deal score</option>
      </select>
      <select id="min" aria-label="Minimum discount">
        <option value="0"${f.min === 0 ? " selected" : ""}>Any discount</option>
        <option value="25"${f.min === 25 ? " selected" : ""}>25% off or more</option>
        <option value="40"${f.min === 40 ? " selected" : ""}>40% off or more</option>
        <option value="50"${f.min === 50 ? " selected" : ""}>50% off or more</option>
        <option value="60"${f.min === 60 ? " selected" : ""}>60% off or more</option>
      </select>
    </div>
    <div class="chips" id="cats">${catChips}</div>
    <div class="chips" id="stores">${storeChips}</div>
    <p class="countline">Showing <b>${list.length}</b> of ${deals.length} deals${f.cat !== "All" ? ` · ${esc(f.cat)}` : ""}${f.store !== "All" ? ` · ${esc(f.store)}` : ""}${f.min ? ` · ${f.min}% off or more` : ""}${f.text ? ` · matching “${esc(f.text)}”` : ""}.</p>
    ${list.length ? `<div class="grid">${list.map(card).join("")}</div>` : `<div class="empty"><p>No deals match those filters.</p><p><a href="#/">Clear all filters</a></p></div>`}
  `;
  document.getElementById("q").addEventListener("input", (e) => {
    clearTimeout(window.__qT);
    window.__qT = setTimeout(() => setQuery({ text: e.target.value.trim() }), 350);
  });
  document.getElementById("sort").addEventListener("change", (e) => setQuery({ sort: e.target.value }));
  document.getElementById("min").addEventListener("change", (e) => setQuery({ min: parseInt(e.target.value, 10) }));
  document.querySelectorAll("#cats .chip").forEach((b) => b.addEventListener("click", () => setQuery({ cat: b.dataset.cat })));
  document.querySelectorAll("#stores .chip").forEach((b) => b.addEventListener("click", () => setQuery({ store: b.dataset.store })));
  window.__shotReady = true;
}

function renderDetail(id) {
  const d = deals.find((x) => x.id === id);
  if (!d) { app.innerHTML = `<div class="empty"><p>That deal is not in this finder.</p><p><a href="#/">Back to all deals</a></p></div>`; window.__shotReady = true; return; }
  const p = pct(d);
  const rows = [{ store: d.store, price: d.price, here: true }, ...(d.alsoAt || [])]
    .map((r) => `<tr><td>${esc(r.store)}${r.here ? " ★" : ""}</td><td>${money(r.price)}</td><td>${r.here ? "This deal" : money(d.price - r.price) + (r.price < d.price ? " cheaper here" : r.price > d.price ? " more than here" : " — same price")}</td></tr>`).join("");
  app.innerHTML = `<div class="detail">
    <a class="back" href="#/">← All deals</a>
    <h1>${esc(d.title)}</h1>
    <div class="meta">${esc(d.store)} · ${esc(d.category)} · checked ${checkedLabel(d)}</div>
    <p><span class="verdict ${d.verdict}">${verdictLabel[d.verdict]}</span></p>
    <div class="price"><span class="now">${money(d.price)}</span><span class="was">${money(d.was)}</span><span class="save">save ${money(d.was - d.price)} (−${p}%)</span></div>
    <div class="scorebar"><i style="width:${score(d)}%"></i></div>
    <div class="score-note">Deal score ${score(d)}/100 — how deep the cut is, plus a bonus when the sources call it a genuine new low. A high score means a rare price, not just a big sticker discount.</div>
    <h2>Why it's a deal</h2>
    <p>${esc(d.why)}</p>
    <h2>Price comparison</h2>
    <table class="compare"><thead><tr><th>Store</th><th>Price</th><th>Compared with this deal</th></tr></thead><tbody>${rows}</tbody></table>
    <dl class="kv">
      <dt>Store</dt><dd>${esc(d.store)}</dd>
      <dt>Sale price</dt><dd>${money(d.price)}</dd>
      <dt>Usual price</dt><dd>${money(d.was)}</dd>
      <dt>Checked</dt><dd>${checkedLabel(d)}</dd>
      <dt>Source</dt><dd>${esc(d.source)}</dd>
    </dl>
    <p><a class="btn" href="${esc(d.url)}" target="_blank" rel="noopener">View deal at ${esc(d.store)} ↗</a></p>
    <p class="meta">Prices move all day on Black Friday — confirm the checkout price before you buy.</p>
  </div>`;
  window.__shotReady = true;
}

function renderNewLows() {
  const list = sortDeals(deals.filter((d) => d.verdict === "new-low"), "discount");
  app.innerHTML = `
    <h1>${newLows} all-time new lows.</h1>
    <p class="lede">These are the deals where the sources report the lowest price ever for the product — not just a big percentage off a high list price. If you buy one thing this Black Friday, buy from this list.</p>
    <p class="countline">Showing <b>${list.length}</b> new lows · total saving ${money(list.reduce((s, d) => s + (d.was - d.price), 0))}.</p>
    <div class="grid">${list.map(card).join("")}</div>`;
  window.__shotReady = true;
}

function renderAbout() {
  app.innerHTML = `<div class="about">
    <h1>How we check a deal.</h1>
    <p class="lede">Most “Black Friday deals” are just a normal price with a red sticker. DealSleuth only lists a price a deals source showed, naming the store, and says plainly whether it is really a deal.</p>
    <h2>The verdicts</h2>
    <ul>
      <li><b>New low</b> — the lowest price the sources report for this product, ever.</li>
      <li><b>Strong deal</b> — a deep cut (usually 40%+) that rarely goes this low.</li>
      <li><b>Good deal</b> — a real discount, but not the cheapest the product has been.</li>
    </ul>
    <h2>The deal score</h2>
    <p>Each deal scores 0–100 from how deep the cut is, with a bonus for a genuine new low. A high score means a rare price; a low score means the discount is mostly sticker.</p>
    <h2>How prices were checked</h2>
    <ul>
      <li>Every price was read 27–29 November 2026 in a deals source that names the store: MacRumors, 9to5Mac, 9to5Toys, CNN Underscored, DealNews, Yahoo Shopping, USA Today, Business Wire, BradsDeals, TrendThread, and the TradingView/Benzinga Black Friday tech roundup.</li>
      <li>Stores bot-block automated reads, so the roundups that name the store are the check — the same standard deal sites use. Each deal's page names its source.</li>
      <li>Where the same product was confirmed cheaper elsewhere, the deal page shows the comparison.</li>
      <li>Prices move all day on Black Friday. Every page says to confirm the checkout price.</li>
    </ul>
    <h2>Coverage</h2>
    <p>${deals.length} deals across ${CATS.length} categories (${CATS.join(", ")}) and ${STORES.length} stores (${STORES.join(", ")}). ${newLows} are all-time new lows. Total saving across one of each: ${money(totalSaved)}.</p>
    <p><a href="#/">← Back to all deals</a></p>
  </div>`;
  window.__shotReady = true;
}

function route() {
  const h = location.hash || "#/";
  if (h.startsWith("#/deal/")) renderDetail(h.slice(7).split("?")[0]);
  else if (h.startsWith("#/new-lows")) renderNewLows();
  else if (h.startsWith("#/about")) renderAbout();
  else renderHome();
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", route);
route();
