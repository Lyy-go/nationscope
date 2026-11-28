[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/lyy-go/nationscope/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/lyy-go/nationscope/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

# NationScope

A working national statistics site for the [make.fun best national statistics site bounty](https://make.fun/bounty/best-national-statistics-site-20261126-0539): sixteen countries, four indicators, one source, every figure labelled with its year.

## What it shows

- **Leaderboard** — all sixteen countries in one sortable table (population, GDP, GDP per person, life expectancy), with a search box, rank-by buttons, world totals, four "at a glance" leaders and a population bar chart.
- **Rankings** — one full ranked table and bar chart per indicator, switched by tabs, with each country's share of the world total.
- **Country profiles** — one page per country: all four figures with ranks and world shares, a "country against the world" comparison, a sourced figures table, and previous/next neighbours by population.
- **Compare** — pick any two countries and see every indicator side by side, with a ratio column and bars.
- **Method** — what each indicator means, its World Bank series code and year, how to read the figures, and what is deliberately left out.
- **About** — why these sixteen countries and why one source.

## Where the numbers come from

Every figure is from the World Bank's World Development Indicators (CC BY 4.0), retrieved November 2026: population SP.POP.TOTL (2024), GDP NY.GDP.MKTP.CD (2024), GDP per capita NY.GDP.PCAP.CD (2024), life expectancy SP.DYN.LE00.IN (2023). Nothing is invented — where a figure had no common year and definition across countries, it was left out rather than filled in. The sixteen countries hold about 63% of the world's people and produce about 70% of world GDP.

## Why the numbers agree

All figures live in one place, `app/data.js`. Ranks, world shares, ratios and chart widths are computed from that data at render time, so the leaderboard, the rankings, the country pages and the compare page can never disagree.

## Layout

- `app/index.html` — page shell, navigation, footer
- `app/main.js` — hash router and control wiring
- `app/views.js` — one renderer per page
- `app/data.js` — the sixteen countries and the four indicators, with sources
- `app/charts.js` — CSS bar charts drawn from the numbers
- `app/format.js` — number formatting
- `app/style.css` — the whole look: paper, deep ink, one teal accent

Static files only, no build step, no network requests. Serve `app/` with any static server — for example `node serve.ts` — and open http://localhost:8080.
