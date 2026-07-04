---
title: Factor Investing Model
category: Quantitative Model
date: 2026-02
summary: Multi-factor equity model testing value, momentum, quality, and size premia.
tags: [Factor Investing, Fama-French, Momentum, Value]
chart:
  type: bar
  title: Annualized factor premia in the sample (%) — sample output
  data:
    - { label: Value, value: 3.2 }
    - { label: Momentum, value: 5.1 }
    - { label: Quality, value: 2.7 }
    - { label: Size, value: 1.4 }
---

> 🚧 **Work in progress** — the full model and write-up will be published here soon.

## Planned scope

- Constructing factor portfolios (long-short deciles) from fundamental and price data
- Fama-French style regressions to measure exposures and alpha
- Factor correlation and combination into a multi-factor portfolio
- Robustness checks across sub-periods and regions

## Deliverables

Python notebook plus a summary of which factors carried the sample period.
