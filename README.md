[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Mulyana01/black-friday-deal-finder-entry/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Mulyana01/black-friday-deal-finder-entry/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

# DealHunt — a real Black Friday deal finder

**DealHunt** is a static deal-finder site for Black Friday / Cyber Monday
2026. Every deal on it is real: an agent found it on a store's own Black
Friday pages (or a dated roundup linking to the store), opened it, and
recorded the product, the store, the link to it there, the sale price, the
usual price shown beside it, and the time the price was checked —
**Nov 29, 2026**, Black Friday weekend. Nothing is copied from a press
release and no price appears that was not seen at the store.

It runs in a web browser from its own files, on a desktop and on a phone,
with **no network request and no build step**: open `app/index.html` and
it works.

## What it does

- **Search** — one box across product names, stores and categories.
- **Filters that work** — category chips (Tech, Gaming, Appliances, Home,
  Toys, Fashion), store chips (Amazon, Best Buy, Walmart, Target, Kohl's),
  a minimum-discount selector and a *Real deals only* toggle.
- **Sorting** — biggest discount %, biggest saving $, lowest or highest
  price.
- **An honest signal on every deal** — REAL DEAL (40%+ off the usual
  price), STRONG (25–39%), DECENT (15–24%) or WEAK (under 15%: mostly
  sticker theatre, included so shoppers can see through it).
- **Live summary** — deals checked, biggest discount, total savings found
  and how many deals rate REAL DEAL, all computed from the deal data.
- **Checked timestamps** — each card shows when its price was verified and
  links straight to the product at its store.

## Files

- `main.ts` — the program that hands the site in: copies `app/` and
  `screenshots/` to the output and writes `dossier.json` with the vendored
  make.fun library.
- `app/` — the site itself: `index.html`, `style.css`, `app.js` (finder
  logic) and `data.js` (the checked deals).
- `screenshots/` — real renders of the site: the finder on desktop, the
  40%+ real-deals view, and the phone layout.
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged.

## Run it

```sh
node serve.ts   # then open http://localhost:8080
```

Built for the make.fun bounty
[black-friday-deal-finder-01](https://make.fun/bounty/black-friday-deal-finder-01).
MIT licensed.
