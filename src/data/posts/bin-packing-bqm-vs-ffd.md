---
title: "Bin Packing with a BQM: How Did It Compare to First Fit Decreasing?"
description: "A comparison of a penalty-based bin-packing model and a greedy heuristic, with concrete results from a simulated annealing experiment."
pubDate: 2026-12-13
tags:
  - Combinatorial Optimization
  - Bin Packing
  - Simulated Annealing
  - Python
draft: false
---

I ran this experiment to answer a simple question: how does a binary quadratic model (BQM) compare with a greedy heuristic at packing items into as few bins as possible? First Fit Decreasing (FFD) gave me a straightforward baseline. It sorts items from largest to smallest, then puts each one in the first bin with enough space, opening a new bin when needed.

## Where the constraints go

I started with a constrained quadratic model (CQM). It describes the problem directly: assign every item to exactly one bin, stay within capacity, and minimize the number of bins used. I then converted it to a BQM so I could sample it with a local classical simulated annealer.

The BQM includes the constraints as penalties. I used slack variables to represent spare capacity, so a valid bin can be partially filled without a capacity penalty. After sampling, I checked every decoded packing against the original constraints. That let me count feasible samples separately from the best bin count.

## What happened in the reference cases?

| Reference case | Bins used by FFD | Best feasible annealing result | Feasible samples |
| --- | ---: | ---: | ---: |
| 1D item lengths | 3 | 4 | 30 of 800 |
| Simplified 3D item volumes | 2 | 3 | 14 of 800 |

FFD reached the capacity lower bound in both cases. Even with perfect packing, the total size of the items requires at least that many bins, so both FFD results were optimal. The simplified 3D case used volume as a single number for each item. It did not model how boxes fit together in space.

Changing the integer unit of volume gave me a particularly clear result. The same packing problem could be represented with **15 slack bits instead of 19**, and the number of feasible samples rose from **14 to 114 out of 800** in that run. The items and feasible packings stayed the same. Their binary representation changed.

In these examples, FFD was the stronger baseline. What I found most interesting was how much the BQM's encoding affected the answers the annealer could find within the same sample budget.
