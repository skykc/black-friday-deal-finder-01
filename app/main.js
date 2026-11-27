// Wiring: hash routes, the filter bar and the search box. One job.
//
//   #/             the deal board, with search and filters
//   #/deal/<id>    one deal, with its source, check time and cross-store match
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { deals, stores, categories } from "./deals.js";
import { emptyFilters, applyFilters, DISCOUNT_STEPS } from "./filters.js";
import { SORTS } from "./verdict.js";
import { listPage, dealPage, missingPage } from "./render.js";

const app = document.getElementById("app");
const filters = emptyFilters();

function filterBar() {
  const categoryOptions = ["All", ...categories].map((c) => `<option${c === filters.category ? " selected" : ""}>${c}</option>`).join("");
  const storeOptions = ["All", ...stores].map((s) => `<option${s === filters.store ? " selected" : ""}>${s}</option>`).join("");
  const discountOptions = DISCOUNT_STEPS.map((s) => `<option value="${s.value}"${s.value === filters.minDiscount ? " selected" : ""}>${s.label}</option>`).join("");
  const sortOptions = Object.entries(SORTS).map(([k, v]) => `<option value="${k}"${k === filters.sort ? " selected" : ""}>${v.label}</option>`).join("");
  return `<div class="controls">
  <label class="search">Search <input id="q" type="search" placeholder="Try “airpods”, “TV”, “Dyson”…" value="${filters.query.replace(/"/g, "&quot;")}"></label>
  <label>Category <select id="category">${categoryOptions}</select></label>
  <label>Store <select id="store">${storeOptions}</select></label>
  <label>Discount <select id="discount">${discountOptions}</select></label>
  <label>Sort <select id="sort">${sortOptions}</select></label>
</div>`;
}

function renderList() {
  document.title = "Bargain Beacon — Black Friday Deal Finder";
  const shown = applyFilters(deals, filters);
  app.innerHTML = filterBar() + `<div id="results">${listPage(shown, deals.length, deals)}</div>`;
  const rerender = () => {
    const results = document.getElementById("results");
    if (results) results.innerHTML = listPage(applyFilters(deals, filters), deals.length, deals);
  };
  document.getElementById("q").addEventListener("input", (e) => { filters.query = e.target.value; rerender(); });
  document.getElementById("category").addEventListener("change", (e) => { filters.category = e.target.value; rerender(); });
  document.getElementById("store").addEventListener("change", (e) => { filters.store = e.target.value; rerender(); });
  document.getElementById("discount").addEventListener("change", (e) => { filters.minDiscount = Number(e.target.value); rerender(); });
  document.getElementById("sort").addEventListener("change", (e) => { filters.sort = e.target.value; rerender(); });
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : "Not found"} | Bargain Beacon`;
    app.innerHTML = found ? dealPage(found, deals) : missingPage();
  } else {
    renderList();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener("hashchange", render);
render();
