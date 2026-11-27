// HTML for the deal cards and the detail page, built from the deal data.
// Every value is escaped before it goes into the page, and every number on a
// card comes from verdict.js, so the discount always matches the two prices.

import { usd, percentOff, saved, verdictClass } from "./verdict.js";

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export function checkTime(iso) {
  return new Date(iso).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" }) + " UTC";
}

export function card(d) {
  return `<article class="card">
  <div class="card-top"><span class="badge ${verdictClass(d)}">${escape(d.verdict)}</span><span class="off">-${percentOff(d)}%</span></div>
  <h3><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h3>
  <p class="meta">${escape(d.store)} &middot; ${escape(d.category)}</p>
  <p class="price">${usd(d.price)} <s>${usd(d.was)}</s></p>
  <p class="save">You save ${usd(saved(d))}</p>
  <p class="checked">Checked ${checkTime(d.checked)}</p>
  <p class="source">Source: ${escape(d.source)}</p>
  <p class="go"><a href="${escape(d.url)}" rel="noopener" target="_blank">View deal at ${escape(d.store)} &rarr;</a></p>
</article>`;
}

export function summaryStrip(all) {
  const lows = all.filter((d) => d.verdict === "NEW LOW").length;
  const strong = all.filter((d) => d.verdict === "STRONG").length;
  const fair = all.filter((d) => d.verdict === "FAIR").length;
  const deepest = [...all].sort((a, b) => percentOff(b) - percentOff(a))[0];
  return `<p class="summary"><strong>${lows} new lows</strong> &middot; ${strong} strong &middot; ${fair} fair &middot; Deepest cut: ${escape(deepest.title)} at -${percentOff(deepest)}%</p>`;
}

export function listPage(deals, total, all) {
  const cards = deals.length === 0
    ? '<li class="empty">No deal matches. Loosen a filter or clear the search.</li>'
    : deals.map((d) => `<li>${card(d)}</li>`).join("");
  return `${summaryStrip(all)}<p class="count"><strong>${deals.length}</strong> of ${total} deals shown</p>
<ul class="grid">${cards}</ul>`;
}

export function dealPage(d, others) {
  const same = others.filter((o) => o.id !== d.id && o.title === d.title);
  const compare = same.length === 0
    ? ""
    : `<section class="compare"><h2>Same product, another store</h2>
<ul>${same.map((o) => `<li><strong>${escape(o.store)}</strong> — ${usd(o.price)} (usually ${usd(o.was)}, -${percentOff(o)}%) <a href="${escape(o.url)}" rel="noopener" target="_blank">View at ${escape(o.store)} &rarr;</a></li>`).join("")}</ul>
<p class="compare-note">Cheapest first: ${usd(Math.min(d.price, ...same.map((o) => o.price)))} wins this product today.</p></section>`;
  return `<p class="back"><a href="#/">&larr; All deals</a></p>
<article class="detail">
  <p><span class="badge ${verdictClass(d)}">${escape(d.verdict)}</span> <span class="off">-${percentOff(d)}%</span></p>
  <h1>${escape(d.title)}</h1>
  <p class="meta">${escape(d.store)} &middot; ${escape(d.category)}</p>
  <p class="price big">${usd(d.price)} <s>${usd(d.was)}</s></p>
  <p class="save big">You save ${usd(saved(d))} (${percentOff(d)}% off)</p>
  <p class="why"><strong>Why it counts as ${escape(d.verdict)}:</strong> ${escape(d.why)}</p>
  <dl>
    <dt>Store</dt><dd>${escape(d.store)}</dd>
    <dt>Category</dt><dd>${escape(d.category)}</dd>
    <dt>Checked</dt><dd>${checkTime(d.checked)}</dd>
    <dt>Read in</dt><dd>${escape(d.source)}</dd>
  </dl>
  <p class="go big"><a href="${escape(d.url)}" rel="noopener" target="_blank">View deal at ${escape(d.store)} &rarr;</a></p>
</article>
${compare}`;
}

export function missingPage() {
  return `<h1>Deal not found</h1>
<p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
