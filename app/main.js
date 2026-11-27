// DealHound router: hash routes, toolbar wiring, live re-rendering.
//
//   #/            the finder, with search + filters + sort
//   #/deal/<id>   one deal, with the evidence behind it
//   #/about       how the finder checks its deals
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { deals } from "./data.js";
import { filterDeals, sortDeals } from "./filters.js";
import { about, detail, list, missing } from "./views.js";

const app = document.getElementById("app");

const state = {
  query: "",
  category: "All",
  store: "All",
  minOff: 0,
  sort: "discount",
};

function renderList() {
  const filtered = filterDeals(deals, state);
  const shown = sortDeals(filtered, state.sort);
  app.innerHTML = list(deals, shown, state);

  const q = app.querySelector("#q");
  q.addEventListener("input", () => {
    state.query = q.value;
    renderList();
    const again = app.querySelector("#q");
    again.focus();
    again.setSelectionRange(again.value.length, again.value.length);
  });
  app.querySelector("#store").addEventListener("change", (e) => {
    state.store = e.target.value;
    renderList();
  });
  app.querySelector("#minoff").addEventListener("change", (e) => {
    state.minOff = Number(e.target.value);
    renderList();
  });
  app.querySelector("#sort").addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderList();
  });
  for (const chip of app.querySelectorAll(".chip")) {
    chip.addEventListener("click", () => {
      state.category = chip.dataset.category;
      renderList();
    });
  }
}

function render() {
  window.__shotReady = false;
  const hash = location.hash;
  const dealMatch = hash.match(/^#\/deal\/([^/?#]+)/);
  if (dealMatch) {
    const found = deals.find((d) => d.id === decodeURIComponent(dealMatch[1]));
    if (found) {
      document.title = `${found.title} | DealHound`;
      const similar = deals
        .filter((d) => d.category === found.category && d.id !== found.id)
        .slice(0, 4);
      app.innerHTML = detail(found, similar);
    } else {
      document.title = "Not found | DealHound";
      app.innerHTML = missing();
    }
  } else if (hash === "#/about") {
    document.title = "About | DealHound";
    app.innerHTML = about();
  } else {
    document.title = "DealHound — Black Friday Deal Finder";
    renderList();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener("hashchange", render);
render();
