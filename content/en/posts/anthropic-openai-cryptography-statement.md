---
title: "Anthropic & OpenAI Statement on Cryptography"
date: 2026-12-05T21:15:00+01:00
description: "Full joint statement from Anthropic and OpenAI confirming AI-discovered weaknesses in internet cryptography, plus the timeline from rumors to confirmation."
translationKey: "anthropic-openai-cryptography-statement"
tags:
  - "ai"
  - "encryption"
  - "security"
  - "cryptography"
  - "pqc"
---

*Joint statement from Anthropic and OpenAI on recent advances in cryptography, published on [anthropic.com](https://www.anthropic.com/news/joint-statement-cryptography) on December 5, 2026:*

In recent months, while testing unreleased models, researchers at Anthropic and OpenAI separately found weaknesses in some of the cryptography that protects the internet. The weaknesses are in the underlying mathematics and have always existed. These findings do not affect NIST’s post-quantum standards and they aren’t an immediate threat to the public.

We promptly reported these weaknesses to the US government and have been working closely with them since then, including close consultation on what to disclose and when, while emphasizing the need to move responsibly and quickly. The government referred to these discoveries in [its December 2 announcement](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/).

We strongly support the [government’s call](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities) to speed up the move to post-quantum cryptography—the new standards rely on different math principles that do not share the same weaknesses. These weaknesses are also unrelated to [Anthropic’s recent papers on lattice cryptography](https://github.com/anthropics/formal-math/tree/main/lattices).

AI is advancing quickly, and American labs are not the only research labs. We and everyone else can address these challenges by taking the steps the NSA has laid out. Anthropic and OpenAI are aggressively bringing forward the migration of our own systems from several years out to the first half of 2027, with critical systems finishing migration earlier.

We test our models’ cryptographic capabilities to learn what they can do before we release them, and because finding weaknesses early gives defenders time to act. This is best practice in cryptography: systems earn trust by surviving repeated attempts to break them. As the Turing Award-winning cryptographer Shafi Goldwasser [wrote this week](https://fortune.com/2026/12/04/ai-quantum-computing-cryptography-goldwasser-anthropic-lattice/?googsrc=ai-uk), slowing legitimate research will not prevent adversaries from making similar discoveries. We have restricted access to these findings, tightened security around our most capable models, and are not publishing our methods or exact discovery timelines. Both companies are also increasing safeguards around our commercial and internal models to prevent them from helping to develop new attacks on widely used cryptography.

---

## Timeline: rumors, denial, confirmation

It took less than a week for this story to go from dismissed rumor to official confirmation:

- **November 30, 2026 (morning) — Rumors:** Reports began circulating that AI had broken widely used asymmetric encryption. I published [The End of Encryption as We Know It](/posts/end-of-encryption/) on what a break in foundational cryptography would mean.
- **November 30, 2026 (afternoon) — Denial:** Pushback quickly followed claiming the rumor was false and that any new discoveries were unrelated. I added a correction at the top of my original post.
- **December 2–3, 2026 — Official warning:** The ONCD, NSA, and CISA issued a joint statement acknowledging AI-driven mathematical discoveries affecting cryptography currently in use and urging immediate migration to NIST post-quantum standards (covered in [Time to Move to Post-Quantum Cryptography](/posts/time-to-migrate-to-pqc/)).
- **December 5, 2026 — Confirmation:** Anthropic and OpenAI published the joint statement above, directly confirming that researchers at both labs independently found underlying mathematical weaknesses in internet cryptography while testing unreleased models — and are pulling their own PQC migration forward to the first half of 2027.

Looking back at [the original post](/posts/end-of-encryption/), the correction I added that afternoon turned out to be wrong. The early rumors may have been rough around the edges, but the core of the story was real.
