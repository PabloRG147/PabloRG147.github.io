---
title: "How I Simulated the Nine-Qubit Shor Code in Python"
description: "Follow a single bit flip through syndrome checks, recovery, decoding, and a fidelity test in a statevector simulation."
pubDate: 2026-12-13
tags:
  - Quantum Error Correction
  - Shor Code
  - Python
  - NumPy
draft: false
---

The part of quantum error correction I wanted to see in code was how to find an error while preserving the state of a logical qubit. I used the nine-qubit Shor code and worked through the steps in a Python notebook: encode a state, introduce an error, read its syndrome, apply a correction, and decode.

## Encode one qubit into three blocks

I started with a single-qubit state, α|0⟩ + β|1⟩, and eight auxiliary qubits in |0⟩. The encoder maps the logical state onto nine physical qubits arranged in three blocks. Each block uses one of two three-qubit states, proportional to |000⟩ + |111⟩ or |000⟩ − |111⟩. The sign across the blocks is what lets the code detect phase errors, while parity checks within each block detect bit flips.

A nine-qubit statevector has 512 amplitudes. That made it possible to represent each gate as a 512 × 512 matrix and inspect the state after each step.

## Follow one bit flip

Take an X error on q1, the middle qubit of the first block when counting from zero. The first two stabilizers compare q0 with q1 and q1 with q2. A flip on q1 changes both parities.

| Check | Syndrome after X on q1 |
| --- | --- |
| Z₀Z₁ and Z₁Z₂ | −1, −1 |
| The other four Z-type checks | +1, +1, +1, +1 |
| The two X-type checks | +1, +1 |

The syndrome gives enough information to choose a recovery operation without learning the values of α and β. In this example I apply X on q1 again. Since applying X twice gives the identity, the state returns to the code space and all eight checks give +1.

## Verify the decoded state

After applying the inverse encoder, I can compare the decoded register with the original logical state and its eight zero ancillas. For normalized pure statevectors, I use the squared magnitude of the inner product.

```python
fidelity = abs(np.vdot(initial_state, decoded_state)) ** 2
```

The expected fidelity for this ideal single-error example is 1, up to numerical precision. This is a more informative check than looking at the probabilities of measuring 0 or 1. Those probabilities could agree while the relative phase was still wrong.
