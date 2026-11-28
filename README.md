# Hearthledger — Household Budget

[![make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/syuaibcvk/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/syuaibcvk/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

A household budget site that runs entirely in the browser: plan category
envelopes with a 50/30/20 split, record every money movement in a ledger,
tick off recurring bills, fund named savings goals, and read a plain-language
monthly report. It ships with a demo household (two incomes, two kids, three
months of real figures) and keeps everything on the device — no account, no
bank link, no network requests.

## Pages

- **Dashboard** — income, spending, saving, and what's left; a spending
  donut; categories to watch; bills still due; goals; recent entries.
- **Budget** — editable planned amounts per category with spent-vs-planned
  bars and Needs / Wants / Savings split cards.
- **Ledger** — add and delete entries, filter by search, category, and type.
- **Bills** — recurring bills in due-date order, ticked off per month.
- **Goals** — progress bars and contributions that also land in the ledger.
- **Reports** — three-month income/spending/saving bars, category changes
  against last month, and written insights.
- **Guide** — a working habits checklist plus specific guidance on
  groceries, bills, emergency funds, and tight months.

Every control works: month switching, plan editing, filters, checkboxes,
and forms all update the figures and persist in `localStorage`. The footer
button resets the demo household.

## Run it

```sh
node serve.ts            # serves app/ at http://localhost:8080
node serve.ts --port 9000
```

## Layout

- `app/` — the static site (plain ES modules, one job per file, no build step)
- `main.ts` — copies `app/` and `screenshots/` to the output and writes the dossier
- `serve.ts` — a small static file server for local viewing
- `shots.json` — the screenshot list for the entry
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged

Licensed under the MIT License; see `LICENSE`.
