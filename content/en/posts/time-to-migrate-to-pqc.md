---
title: "Time to Move to Post-Quantum Cryptography"
date: 2026-12-03T11:35:00+01:00
description: "After the joint CISA, NSA, and ONCD statement on AI cryptographic breakthroughs, waiting is no longer a strategy. Here is how to start migrating to PQC now."
translationKey: "time-to-migrate-to-pqc"
tags:
  - "ai"
  - "encryption"
  - "security"
  - "cryptography"
  - "pqc"
---

A few days ago, I wrote about [the end of encryption as we know it](/posts/end-of-encryption/) and quickly added a correction when the rumor about RSA being cracked turned out to be false. The rumor was wrong on the specifics — yet the smoke was real.

On December 2, 2026, the Office of the National Cyber Director (ONCD), the NSA, and CISA published a [Joint Statement on Recent Advances in Cryptographic and Cybersecurity Capabilities](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities). In short: frontier AI models developed by U.S. companies have demonstrated the ability to solve complex, previously unsolved mathematical problems, and those companies have responsibly disclosed discoveries affecting some cryptography currently in use.

The agencies are careful to add that these advances do not represent an immediate, widespread collapse of today's encryption. In the very same breath, however — alongside an NSA advisory on immediate post-quantum actions and coordinated statements from major cloud and AI providers — they urge both the public and private sectors to accelerate migration to NIST Post-Quantum Cryptography (PQC) standards without delay.

## Read between the lines

When government cyber agencies and every major infrastructure vendor step up on the same day to say "there is no crisis today, *but* upgrade your cryptography expeditiously," waiting is no longer a reasonable plan.

Notice what just changed. For years, the PQC timeline was anchored solely to quantum hardware — something easy to push five or ten years down the road. Now there is a second, much faster curve in play: frontier AI models attacking hard mathematical problems directly. Even if today's discoveries do not break the internet overnight, the margin of safety we assumed we had is shrinking rapidly.

## What to start doing right now

Migrating cryptography across real systems takes months or years, not a weekend. If you maintain servers, applications, certificates, or infrastructure, the time to start is now:

1. **Inventory where you use cryptography.** Map every place asymmetric crypto lives in your stack — TLS endpoints, SSH keys, VPNs, JWT signing, code and firmware signing, internal CAs, backups, and third-party libraries. You cannot replace what you have not mapped.
2. **Move transport to TLS 1.3 with hybrid PQC key exchange.** Upgrade servers, reverse proxies, and clients to TLS 1.3 and enable hybrid post-quantum key exchange (such as `X25519MLKEM768`, pairing classical curves with `ML-KEM`). It is already widely supported in modern browsers, OpenSSL, Go, nginx, and CDNs, and it cuts off *harvest now, decrypt later* attacks immediately without breaking legacy interoperability.
3. **Plan your move to NIST PQC standards.** Focus on the standardized NIST primitives — **ML-KEM** (FIPS 203, with `ML-KEM-1024` recommended for high-assurance environments) for key establishment and **ML-DSA** (FIPS 204, up to `ML-DSA-87`) for digital signatures. Prioritize long-lived trust anchors first: firmware signing, software signing, and enterprise certificate authorities.
4. **Harden everything that cannot migrate yet.** Retire weak legacy RSA where you still can. Stick to strong symmetric ciphers (AES-256, ChaCha20-Poly1305) and modern hashes (SHA-256 and above). Where classical asymmetric crypto is still unavoidable as a stopgap, move to stronger parameters (such as P-384 or at least RSA-3072), and isolate and monitor legacy systems that cannot be patched.
5. **Design for cryptographic agility.** The biggest takeaway is not to treat this as a one-time swap. If AI keeps pushing mathematical boundaries, our systems need to make rotating algorithms, key formats, and certificate chains routine — not a multi-year fire drill.

## Do not wait for the actual break

In my previous post, I wrote that post-quantum cryptography still felt like murky waters. After this week's joint statement, we no longer get the luxury of sitting on the shore until the water clears. Start your inventory, turn on hybrid PQC on TLS 1.3, and put a real migration plan in motion before an advisory turns into an incident.
