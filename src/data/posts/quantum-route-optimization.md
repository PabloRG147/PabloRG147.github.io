---
title: "What I Learned Testing Quantum Methods for Route Optimization"
description: "A practical look at QUBO modeling and what I learned comparing QuTiP, D-Wave, and Dirac-3 on small routing problems."
pubDate: 2026-12-13
tags:
  - Quantum Optimization
  - QUBO
  - QuTiP
  - D-Wave
draft: false
---

When I started my undergraduate thesis, I wanted to see how quantum methods would handle a familiar problem: finding better routes. I started small. One of my test setups used a single vehicle, one destination, and three possible depots. That was small enough to check the answers exhaustively and still gave me enough structure to compare different routing constraints.

## From routes to a QUBO

I represented routing decisions with binary variables and built a quadratic unconstrained binary optimization (QUBO) model. One part of the objective represented travel cost. Penalty terms made assignments that violated the routing rules more expensive. I also converted the QUBO into an Ising model so I could simulate adiabatic evolution with QuTiP.

I compared the simulation with D-Wave's local classical solver, hybrid solver, and quantum processing unit (QPU), as well as QCI's Dirac-3. I decoded the outputs and checked the original routing constraints before comparing the actual travel cost of each method's best valid route. I recorded the fraction of samples that passed those checks as a separate metric.

## How often did the methods find a valid route?

In case B of the 12-variable test without additional depot restrictions, the D-Wave QPU returned valid routes in **1%** of samples. Dirac-3 reached **78%**, and both the local and hybrid D-Wave solvers reached **100%** in that case. Across the small cases, the best valid routes often had similar travel costs even when the methods differed substantially in how often they found valid answers.

That distinction changed how I read the results. A single good route tells me what a method found at least once. The feasibility rate tells me how much of its output I can actually use. The route cost then lets me compare the decoded solutions on a common scale, even when the reported QUBO energies use different scales.

The [thesis repository](https://github.com/PabloRG147/TFG_Pablo_DeRobledo) contains the notebooks behind the comparison.
