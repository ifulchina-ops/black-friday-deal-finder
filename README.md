# black-friday-deal-finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/ifulchina-ops/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/ifulchina-ops/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

DealHound is a Black Friday deal finder with 19 real deals, found and checked on 27 November 2026 at Amazon, Best Buy, Walmart and Kate Spade Outlet. Every deal carries its store, sale price, usual price, discount, the moment its price was checked, the source that price was read in, and an honest verdict — new low, strong deal or good price — with the evidence behind it. Search, category, store and discount filters all work, on desktop and on a phone.

## What it shows

- **19 verified deals** — from AirPods Pro 3 at $149 (Amazon, an all-time low) and the Sony WH-1000XM5 at $169.99 (Best Buy, the best price ever seen for a new pair) to a $26.10 Kate Spade wristlet (81% off) and a 98-inch Hisense TV at $799.99 ($1,700 saved).
- **Honest verdicts** — a deal is only called a new low when the sources say it is the lowest price ever; the Beats Solo 4, for example, is listed as a strong deal, not a new low, because it has dipped lower before.
- **Same product, compared** — where a deal is live at more than one store (AirPods Pro 3 at Amazon, Walmart and Best Buy; Dyson V9 at three stores), the detail page says so.
- **Finder tools** — live search, category chips, store and minimum-discount filters, and sorting by biggest discount, most dollars saved, lowest price or best verdict. Each deal has its own page with the full facts and a store link.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080. The finder is plain static files under `app/` — no build step, no network requests; the deals are data in `app/data.js`.

## How it is built

- `main.ts` — the entrypoint: copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library.
- `app/index.html`, `app/style.css` — the page shell and the DealHound look.
- `app/data.js` — the 19 deals, each with store, prices, check time, source, verdict and evidence.
- `app/main.js` — the hash router (`#/`, `#/deal/<id>`, `#/about`).
- `app/views.js` — the list, detail and about pages.
- `app/filters.js` — filtering, sorting and the summary stats.
- `app/format.js` — money, discount and date formatting.
- `screenshots/` — four renders of the site in a desktop browser: the finder, a deal page, the Audio filter working, and the phone layout.
- `serve.ts` — a tiny static server for local testing.

---

<sub>Entered on [make.fun](https://make.fun/?ref=noble-beacon-95&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
