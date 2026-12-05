---
title: "The End of Encryption as We Know It, corrected"
date: 2026-11-30T08:50:00+01:00
lastmod: 2026-12-05T21:15:00+01:00
description: "Correction: the RSA cracking rumor appears false, though other discoveries exist. Still, what would happen if AI broke asymmetric encryption?"
translationKey: "end-of-encryption"
tags:
  - "ai"
  - "encryption"
  - "security"
  - "cryptography"
---

> **Correction:** It looks like the rumor about RSA being broken is false. There do appear to be some new discoveries, but they are not related to cracking RSA.
>
> **Update (December 5, 2026):** That correction turned out to be wrong. Anthropic and OpenAI have now officially confirmed that unreleased models independently found mathematical weaknesses in internet cryptography — see the [joint statement and timeline](/posts/anthropic-openai-cryptography-statement/).

Picture this — you walk into a café, order a coffee, and pay with Apple Pay; a notification arrives from your bank while you connect to Wi-Fi and send the receipt to your company for reimbursement. As soon as you are online, your device pulls down software updates and you fire off a few emails.

What do all of these actions have in common? Encryption. It serves three purposes:

- verifying identity,
- confirming integrity (that nobody altered the message),
- protecting confidentiality.

Rumors are currently circulating that an algorithm used for identity verification and message confidentiality has been broken. If that is true, the world as we know it is over. Apple Pay cannot verify your payment, and neither can your bank be sure it is really you paying. Wi-Fi? Without encryption, anyone can see everything you do online. Sending email or updating software? Without encryption, nobody knows who you are downloading an update from or who you are sending a message to (which anyone can read anyway).

## Can anything be done about it?

The realistic answer — not much. The entire system of [asymmetric encryption](https://en.wikipedia.org/wiki/Public-key_cryptography) rests on the assumption that breaking it requires an extraordinary amount of computing power that will remain out of reach for a very long time. If AI can break the cipher — and we can only speculate on how it managed to do so (whether it found a faster prime factorization algorithm, a formula, or something else) — then our trust ends, and with it the way we work and use technology: nobody wants to rely on something that can be broken.

## What can we do today?

First and foremost, stop using RSA (with any key length, even though the rumors only mention RSA-2048) and move to EC (elliptic curves). Beyond that, we are already wading into the murky waters of post-quantum cryptography, where implementations lag behind, hardware acceleration is not widely available, and we still cannot be sure AI will not break those algorithms too.

Symmetric cryptography may be the fallback, but that takes us back to the era before RSA — everyone carrying their own keys on smart cards and praying they never lose them.
