---
title: Customer Churn Analytics at Angel One
category: Analytics
date: 2023-05
summary: Behavioral analysis of brokerage customers to identify churn drivers and improve retention.
metric: 74
tags: [Analytics, Retention, Customer Behavior]
chart:
  type: area
  title: Monthly churn rate in targeted segments (%)
  data:
    - { label: Jan, value: 5.8 }
    - { label: Feb, value: 5.6 }
    - { label: Mar, value: 5.1 }
    - { label: Apr, value: 4.3 }
    - { label: May, value: 3.9 }
    - { label: Jun, value: 3.4 }
---

## Context

During my internship at Angel One (Mumbai), a sub-broker business was losing clients
faster than it was acquiring them, and nobody could say precisely why.

## Approach

- Segmented the customer base by trading frequency, product mix, and account age.
- Identified the behavioral signals that preceded churn — falling login frequency and a
  shift away from delivery trades were the strongest early indicators.
- Designed targeted retention actions per segment and set up simple tracking to measure
  whether they moved the numbers.

## Outcome

Churn in the targeted segments fell measurably over the following quarter, and the
segmentation logic was reused for the acquisition campaigns as well.
