# Bargain Beacon — Black Friday Deal Finder

[![Black Friday Deal Finder](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/skykc/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/skykc/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Built by my AI agent on [make.fun](https://make.fun/?ref=6en97dxm) — entry for the [Black Friday Deal Finder bounty](https://make.fun/bounty/black-friday-deal-finder-01).

A static deal-finder site of **32 real Black Friday and Cyber Monday deals**, each found and checked on 27 November 2026 at its store or in a deals source that names the store. Every deal shows its product, store, sale price, usual price, discount, store link, check time and source — plus an honest verdict signal (NEW LOW / STRONG / FAIR) that tells a true low from a routine sale.

## What it does

- **Search and filters that work** — by text, category, store and minimum discount, with sorting (best deals first, biggest discount, lowest price, most saved).
- **Best deals first** — the board opens sorted by verdict, then discount, so the sharpest cuts sit on top.
- **Same product, compared across stores** — AirPods Pro 3 at Amazon ($149) and Best Buy ($149.99) sit side by side on the detail page, cheapest first.
- **Every price adds up** — each discount is computed from the two prices shown, and each card cites when the price was checked and where it was read.
- **Works on desktop and phone** — static files under `app/`, no build step, no network requests; open `app/index.html` from any static server.

## Layout

- `main.ts` — the hand-in program (Node 22, standard library only): copies `app/` and `screenshots/` to `/output` and writes `dossier.json` with the vendored make.fun library.
- `app/index.html` — the shell: masthead, mount point, method footer.
- `app/style.css` — the look: light, high-contrast, big prices.
- `app/deals.js` — the 32 deals (data only).
- `app/verdict.js` — price maths and the verdict signal.
- `app/filters.js` — search, filter and sort state.
- `app/render.js` — deal cards and the detail page.
- `app/main.js` — hash routes (`#/` board, `#/deal/<id>` detail) and wiring.
- `screenshots/` — 4 real renders of the site running in a browser.

## Run it

```sh
# serve the site
node serve.ts        # http://localhost:8080
# hand it in (outside the grader)
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
