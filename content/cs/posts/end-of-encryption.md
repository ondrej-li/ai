---
title: "Konec šifrování, jak jej známe (opraveno)"
date: 2026-11-30T08:50:00+01:00
lastmod: 2026-12-05T21:15:00+01:00
description: "Oprava: fáma o prolomení RSA se nepotvrdila, nové objevy se týkají něčeho jiného. Co by se ale stalo, kdyby AI asymetrické šifrování prolomila?"
translationKey: "end-of-encryption"
tags:
  - "ai"
  - "sifrovani"
  - "bezpecnost"
  - "kryptografie"
---

> **Oprava:** Podle všeho se fáma o prolomení RSA nezakládá na pravdě. Nějaké nové objevy tu sice jsou, ale nesouvisejí s prolomením RSA.
>
> **Aktualizace (5. prosince 2026):** Tahle oprava se ukázala jako mylná. Anthropic a OpenAI oficiálně potvrdily, že jejich nevydané modely nezávisle objevily matematické slabiny v internetové kryptografii — viz [společné prohlášení a časová osa](/cs/posts/anthropic-openai-cryptography-statement/).

Představte si to — jdete do kavárny, dáte si kávu a zaplatíte přes Apple Pay, přijde vám notifikace od banky, vy se mezitím připojíte k Wi-Fi a pošlete firmě účtenku k proplacení. Hned jak se připojíte, stáhnete si aktualizace softwaru a pošlete pár e-mailů.

Co mají všechny tyto činnosti společného? Šifrování. To slouží ke třem účelům:

- ověření identity,
- potvrzení konzistence (tedy že nikdo zprávu neměnil),
- zabezpečení tajnosti.

V současné době se šíří zprávy, že došlo k prolomení jednoho algoritmu, který slouží k ověření identity a tajnosti zpráv. Pokud je to pravda, pak svět, jak jej známe, končí. Apple Pay neověří vaši platbu a ani banka si nebude jistá, že opravdu platíte. Wi-Fi? Bez šifrování každý vidí, co na internetu děláte. Poslat e-mail nebo aktualizovat software? Bez šifrování nikdo neví, od koho stahujete aktualizaci, nebo komu posíláte zprávu (kterou si nakonec každý přečte).

## Dá se s tím něco dělat?

Reálná odpověď — moc ne. Celý systém [asymetrického šifrování](https://cs.wikipedia.org/wiki/Asymetrick%C3%A1_kryptografie) stojí na předpokladu, že k jeho prolomení je potřeba neskutečná výpočetní síla, kterou nikdo nebude mít hodně dlouho k dispozici. Pokud AI dovede šifru prolomit — a můžeme se jen dohadovat, jak se jí to povedlo (jestli našla lepší algoritmus na faktorizaci na prvočísla, vzorec apod.) —, pak končí naše důvěra a s ní i způsob práce a použití: nikdo nechce používat něco, co se dá prolomit.

## Co můžeme udělat dnes?

V první řadě přestat používat algoritmus RSA (s jakoukoliv délkou klíče, ačkoliv fámy mluví pouze o RSA-2048) a zkusit EC (eliptické křivky). Dál už se pohybujeme v nejasných vodách postkvantové kryptografie, kde implementace váznou, akcelerace nejsou běžně dostupné a kde si stejně nejsme jisti, jestli je AI také neprolomí.

Záchranou může být symetrická kryptografie, ale pak se vrátíme do doby před RSA — každý bude mít svoje klíče na chytrých kartách a modlit se, aby o ně nepřišel.
