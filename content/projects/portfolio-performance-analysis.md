---
title: Portfolio Performance Analysis
category: Python
date: 2025-11
summary: Python toolkit for return attribution, risk metrics, and benchmark comparison.
tags: [Python, pandas, Sharpe Ratio, Attribution]
chart:
  type: bar
  title: Monthly portfolio returns (%) — sample output
  data:
    - { label: Jan, value: 2.1 }
    - { label: Feb, value: -0.8 }
    - { label: Mar, value: 1.6 }
    - { label: Apr, value: 3.2 }
    - { label: May, value: -1.2 }
    - { label: Jun, value: 2.4 }
---

> 🚧 **Work in progress** — the full code and write-up will be published here soon.

## Planned scope

- Ingesting portfolio and benchmark price data with `pandas`
- Return metrics: CAGR, volatility, Sharpe, Sortino, max drawdown, Calmar
- Rolling analysis: drawdown curves, rolling beta and correlation to the benchmark
- Simple performance attribution by asset class

## Deliverables

Reusable Python module + notebook, published on
[GitHub](https://github.com/krishna-kumar-mahato) with a walkthrough.
