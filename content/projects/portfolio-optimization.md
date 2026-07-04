---
title: Portfolio Optimization in Python
category: Quantitative Finance
date: 2025-11
summary: Mean-variance optimization and efficient frontier for a multi-asset portfolio in Python.
metric: 78
tags: [Python, Markowitz, Sharpe Ratio, pandas]
chart:
  type: line
  title: Growth of €100, out-of-sample (max-Sharpe portfolio)
  data:
    - { label: "Jan", value: 100 }
    - { label: "Feb", value: 103 }
    - { label: "Mar", value: 101 }
    - { label: "Apr", value: 106 }
    - { label: "May", value: 109 }
    - { label: "Jun", value: 108 }
    - { label: "Jul", value: 113 }
    - { label: "Aug", value: 116 }
---

## Goal

Construct the efficient frontier for a portfolio of global equity ETFs and bonds, and
find the maximum-Sharpe and minimum-variance portfolios.

## Method

- Pulled five years of monthly price data with `pandas` and computed log returns.
- Estimated the covariance matrix and expected returns (historical mean and a
  shrinkage-adjusted variant for comparison).
- Simulated 20,000 random portfolios and solved the constrained optimization for the
  frontier, long-only, fully invested.
- Backtested the optimized weights out-of-sample against an equal-weight benchmark.

## Result

The maximum-Sharpe portfolio delivered a higher risk-adjusted return out-of-sample than
the equal-weight benchmark, though the gap narrowed considerably — a good practical
lesson in how sensitive Markowitz weights are to estimation error in expected returns.
