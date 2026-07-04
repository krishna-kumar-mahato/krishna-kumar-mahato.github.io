---
title: Portfolio Optimization in Python
category: Python
date: 2025-10
summary: Implementing Markowitz optimization end-to-end in Python — data, solver, and backtest.
tags: [Python, NumPy, SciPy, Markowitz]
chart:
  type: line
  title: Growth of €100, optimized portfolio (out-of-sample) — sample output
  data:
    - { label: Jan, value: 100 }
    - { label: Feb, value: 103 }
    - { label: Mar, value: 101 }
    - { label: Apr, value: 106 }
    - { label: May, value: 109 }
    - { label: Jun, value: 113 }
---

> 🚧 **Work in progress** — the full code and write-up will be published here soon.

## Planned scope

- Downloading and cleaning price data, computing log returns
- Covariance estimation and expected-return inputs
- Solving the optimization with `scipy.optimize` (and a 20,000-portfolio Monte Carlo check)
- Out-of-sample backtest of the optimized weights versus equal weight

## Deliverables

Python notebook on [GitHub](https://github.com/krishna-kumar-mahato), with charts of the
frontier and backtest.
