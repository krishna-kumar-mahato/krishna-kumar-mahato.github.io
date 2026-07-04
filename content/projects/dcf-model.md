---
title: DCF Model
category: Financial Model
date: 2026-04
summary: Discounted cash flow valuation with WACC build-up, terminal value cross-check, and scenario analysis.
tags: [DCF, WACC, CAPM, Terminal Value]
chart:
  type: bar
  title: Implied value per share by scenario (€) — sample output
  data:
    - { label: Bear, value: 34.5 }
    - { label: Base, value: 46.2 }
    - { label: Bull, value: 58.9 }
    - { label: Market price, value: 41.0 }
---

> 🚧 **Work in progress** — the full model and write-up will be published here soon.

## Planned scope

- Three-statement forecast with explicit drivers per revenue segment
- WACC build-up: levered beta from peers, CAPM cost of equity, after-tax cost of debt
- Terminal value via Gordon growth, cross-checked with an exit multiple
- Bear / base / bull scenarios and two-way sensitivity tables (WACC × terminal growth)

## Deliverables

Excel DCF model and a valuation summary with the resulting football field.
