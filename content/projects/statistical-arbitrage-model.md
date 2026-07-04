---
title: Statistical Arbitrage Model
category: Quantitative Model
date: 2026-03
summary: Pairs-trading strategy based on cointegration, with signal generation and backtest.
tags: [Stat Arb, Cointegration, Pairs Trading, Backtesting]
chart:
  type: line
  title: Cumulative strategy P&L, backtest (indexed to 100) — sample output
  data:
    - { label: Jan, value: 100 }
    - { label: Feb, value: 102 }
    - { label: Mar, value: 101 }
    - { label: Apr, value: 105 }
    - { label: May, value: 107 }
    - { label: Jun, value: 111 }
---

> 🚧 **Work in progress** — the full model and write-up will be published here soon.

## Planned scope

- Screening equity pairs for cointegration (Engle-Granger / Johansen tests)
- Z-score based entry and exit signals on the spread
- Backtest with transaction costs and position sizing rules
- Performance evaluation: Sharpe ratio, max drawdown, hit rate

## Deliverables

Python notebook with the full pipeline and a write-up of what worked and what didn't.
