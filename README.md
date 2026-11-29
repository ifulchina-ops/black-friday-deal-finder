# DealSleuth — Black Friday deal finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/ifulchina-ops/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/ifulchina-ops/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

38 real Black Friday 2026 deals, checked by hand 27–29 November 2026
across 8 stores — Amazon, Best Buy, Walmart, Target, B&H Photo, Newegg,
Kohl's and Kate Spade Outlet. Every deal shows the sale price, the usual
price, when it was checked, and an honest verdict — **new low**, **strong
deal**, or **good deal** — with the reason in plain words and the source
that reported the price.

## What it does

- **38 verified deals, 8 stores, 10 categories** — Audio, Computing, TV,
  Phones, Gaming, Home, Kitchen, Smart home, Fashion, Toys. 13 of them
  are all-time new lows; total saving across one of each is $9,771.90.
- **Deal score 0–100 on every deal** — how deep the cut is, plus a bonus
  for a genuine new low. The score is the "is it really a deal?" signal:
  a high score means a rare price, not just a big sticker discount.
- **Deepest cuts strip** — the five biggest percentage cuts on the home
  page, so the best bargains are visible before any scrolling.
- **Search and filters that work** — free text, category chips with
  counts, store chips with counts, minimum discount (25/40/50/60%), and
  sort by discount, saving, price, or deal score. Filters live in the
  hash, so a filtered view is shareable.
- **Deal pages** — each deal has its own page (`#/deal/<id>`) with the
  full reason, the source, and a price comparison against every other
  store where the same product was confirmed (including where another
  store is cheaper — the Beats Solo 4 page says Target beats Best Buy
  by $20).
- **New lows page** — the 13 all-time lows on one page, with their total
  saving.
- **How we check page** — the verdicts, the score, and every source used.

## How prices were checked

Stores bot-block automated reads, so each price was read in a deals
source that names the store: MacRumors, 9to5Mac, 9to5Toys, CNN
Underscored, DealNews, Yahoo Shopping, USA Today, Business Wire,
BradsDeals, TrendThread, and the TradingView/Benzinga Black Friday tech
roundup. The 19 launch deals were first checked 27 Nov and re-confirmed
against the 28–29 Nov roundups; the 19 added deals were checked 29 Nov.
Each deal's page names its source. Prices move all day on Black Friday —
every page says to confirm the checkout price.

## Run it

```sh
node serve.ts        # serves app/ at http://localhost:8080
```

No build step, no network: the site is static files in `app/`
(`index.html`, `style.css`, `main.js`, `data.js`), and every deal links
out to its store with a plain `<a href>`.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and
`screenshots/` into the output directory and writes `dossier.json` with
the kit's vendored `vendor/makefun-frontend.ts`, left exactly as shipped.

## License

0BSD — see [LICENSE](LICENSE).
