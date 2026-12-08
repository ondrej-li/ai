---
title: "Why Extrapolations Stop Working"
date: 2026-12-08T09:20:00+01:00
description: "From brute force to AI in cryptography: why old estimates about P-256 and RSA-2048 security break down once artificial intelligence enters the equation."
translationKey: "why-extrapolations-stop-working"
tags:
  - "ai"
  - "encryption"
  - "security"
  - "cryptography"
  - "pqc"
---

Around the security of today's cryptography — especially elliptic curves (like **P-256**) and **RSA-2048** — a growing number of articles are downplaying the latest news. That pushback is especially loud in cryptocurrency circles (Bitcoin, Ethereum, and the like), and for obvious reasons. If people start worrying that the ground beneath their feet is no longer solid, it hits trust across the entire business and its ecosystems directly.

When you look at how these arguments are usually framed, they come down to two main points:

* **"It is still far away":** They argue that even with the new findings, a real-world break is still a long way off — people used to talk about hundreds of years, and today they still say that even with recent research, it will not happen overnight.
* **"We have been through this many times before":** They remind everyone that cryptographic schemes have been replaced several times in history once they stopped being good enough — systems were simply upgraded and life went on.

Both arguments share one fundamental flaw: they assume tomorrow will more or less look like yesterday. And right now, artificial intelligence is entering the picture.

## How ciphers used to be broken and how longevity was estimated

Looking at the trajectory since the "Churchill era," the beginning was completely straightforward. You simply ran a loop and tried key combinations — pure `brute force`. It was immediately obvious that this was the dumbest and least efficient approach, so that phase did not last long. People quickly started looking for ways to optimize the loop: spotting weak spots, repeating patterns, character or sequence frequencies, common words, and systematically ruling out what was not worth trying.

Things progressed along that axis for a long time. In everyday thinking, it was usually framed around two factors:

* **Growth in computing power:** In hardware terms, exponential growth (such as Moore's Law) was traditionally used as a rough yardstick, even though combinatorics dominate across huge key spaces and quantum algorithms (like Shor's algorithm for integer factorization and discrete logarithms) change the underlying complexity altogether.
* **Optimization and human ingenuity:** Finding smarter ways to simplify or speed up the problem. Sometimes that meant incremental tuning; other times a sudden breakthrough arrived, or nothing moved for years.

That foundation produced estimates like "this will hold for hundreds of years." They are often very rough estimates — sometimes almost absurd if taken literally — yet a huge share of people's trust and peace of mind rests on them.

## What AI changes: the end of comfortable estimates

The core point is simple: **bringing AI into this equation turns the whole thing upside down.**

When we estimate how long it will take before something breaks, we rely on what we know today, how fast things are moving, and what humans can come up with. With AI, we run into two major unknowns:

* **We do not know how fast AI will improve:** There is no reliable curve guaranteeing that the pace of progress will stay anything like what we have seen before.
* **We do not know what AI will invent or what paths it will find:** This is not just faster silicon. It is about how AI can search through hypotheses, connect dots, uncover weaknesses, or assemble approaches that would take humans far longer — or never occur to them at all.

That is why the old rough estimates are losing their footing. Extrapolating the past into a world where AI is in play means drawing certainty from an equation whose variables are changing underneath us.

## Where we actually stand

Looking at the facts, it pays to stay grounded — neither piling on unnecessary panic nor offering false comfort:

* **Post-quantum migration is already underway:** NIST has already published post-quantum standards (such as **ML-KEM** / FIPS 203, **ML-DSA** / FIPS 204, and **SLH-DSA** / FIPS 205), and **NIST IR 8547** sets out the deprecation of quantum-vulnerable public-key algorithms after 2030 and disallowance after 2035, with ongoing work to refine and accelerate the timeline.
* **AI already plays a role, but there is no instant apocalypse:** Unconfirmed rumors about RSA-2048 being broken have been making the rounds recently, while real research shows AI can genuinely assist with vulnerability discovery, analysis, and formal verification — and deployed PQC standards like ML-KEM and ML-DSA have not been broken.
* **Historical comparisons fall short:** It is true that ciphers have been swapped out in the past — but today's speed, system interdependence, and pace of change are on a completely different scale.

The takeaway is clear: do not count on simply extending the old curve into the future. With AI, the equation is changing in real time, and that makes yesterday's estimates far more fragile than they look at first glance.
