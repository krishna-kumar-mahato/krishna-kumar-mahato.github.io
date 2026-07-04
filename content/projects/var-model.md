---
title: VaR Model
category: Quantitative Model
date: 2026-01
summary: Value-at-Risk estimation via historical, parametric, and Monte Carlo methods with backtesting.
tags: [VaR, Risk Management, Monte Carlo, Backtesting]
chart:
  type: bar
  title: 1-day 99% VaR by method (% of portfolio) — sample output
  data:
    - { label: Historical, value: 2.4 }
    - { label: Parametric, value: 2.1 }
    - { label: Monte Carlo, value: 2.6 }
---

> 🚧 **Work in progress** — the full model and write-up will be published here soon.

## Planned scope

- Historical simulation, variance-covariance, and Monte Carlo VaR for a multi-asset portfolio
- Expected shortfall (CVaR) alongside VaR at 95% and 99% confidence
- Kupiec backtest: do realized exceedances match the confidence level?
- Discussion of each method's blind spots (fat tails, correlation breakdown)

## Deliverables

Python notebook and a comparison table of the three methods' performance.
