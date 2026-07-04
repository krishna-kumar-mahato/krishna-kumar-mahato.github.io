---
title: Portfolio Optimization Model
category: Quantitative Model
date: 2025-12
summary: Mean-variance optimization with efficient frontier, constraints, and estimation-error analysis.
tags: [Markowitz, Efficient Frontier, Sharpe Ratio]
chart:
  type: line
  title: Efficient frontier — expected return (%) at each volatility level — sample output
  data:
    - { label: "6% vol", value: 4.1 }
    - { label: "8% vol", value: 5.6 }
    - { label: "10% vol", value: 6.8 }
    - { label: "12% vol", value: 7.6 }
    - { label: "14% vol", value: 8.1 }
---

> 🚧 **Work in progress** — the full model and write-up will be published here soon.

## Planned scope

- Mean-variance optimization over a multi-asset universe (equities, bonds, gold)
- Efficient frontier with long-only and fully-invested constraints
- Maximum-Sharpe and minimum-variance portfolios
- How estimation error in expected returns destabilizes the weights — and shrinkage as a fix

## Deliverables

Model with documented assumptions and an out-of-sample comparison against equal weight.
