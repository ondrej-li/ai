---
title: "Prohlášení Anthropic a OpenAI ke kryptografii"
date: 2026-12-05T21:15:00+01:00
description: "Překlad společného prohlášení Anthropic a OpenAI potvrzujícího slabiny v internetové kryptografii objevené AI, včetně časové osy od fám po potvrzení."
translationKey: "anthropic-openai-cryptography-statement"
tags:
  - "ai"
  - "sifrovani"
  - "bezpecnost"
  - "kryptografie"
  - "pqc"
---

*Překlad společného prohlášení společností Anthropic a OpenAI k nedávným pokrokům v kryptografii, zveřejněného 5. prosince 2026 na [anthropic.com](https://www.anthropic.com/news/joint-statement-cryptography):*

V posledních měsících výzkumníci ve společnostech Anthropic a OpenAI při testování nevydaných modelů nezávisle na sobě objevili slabiny v části kryptografie, která chrání internet. Tyto slabiny spočívají v samotném matematickém základu a existovaly odjakživa. Tato zjištění nemají vliv na postkvantové standardy NIST a nepředstavují pro veřejnost bezprostřední hrozbu.

Tyto slabiny jsme neprodleně nahlásili vládě USA a od té doby s ní úzce spolupracujeme, včetně podrobných konzultací o tom, co a kdy zveřejnit, přičemž zdůrazňujeme nutnost postupovat zodpovědně a rychle. Vláda na tyto objevy odkázala ve [svém oznámení z 2. prosince](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/).

Důrazně podporujeme [výzvu vlády](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities) k urychlení přechodu na postkvantovou kryptografii — nové standardy jsou založeny na odlišných matematických principech, které stejnými slabinami netrpí. Tyto slabiny rovněž nesouvisejí s [nedávnými studiemi společnosti Anthropic o mřížkové kryptografii](https://github.com/anthropics/formal-math/tree/main/lattices).

AI se vyvíjí rychle a americké laboratoře nejsou jedinými výzkumnými pracovišti. My i všichni ostatní můžeme těmto výzvám čelit podniknutím kroků, které vytyčila NSA. Anthropic a OpenAI výrazně urychlují migraci vlastních systémů z horizontu několika let na první polovinu roku 2027, přičemž u kritických systémů bude migrace dokončena ještě dříve.

Kryptografické schopnosti našich modelů testujeme proto, abychom věděli, co dokážou ještě před jejich vydáním, a protože včasné odhalení slabin dává obráncům čas jednat. V kryptografii jde o osvědčenou praxi: systémy si získávají důvěru tím, že obstojí v opakovaných pokusech o prolomení. Jak [tento týden napsala](https://fortune.com/2026/12/04/ai-quantum-computing-cryptography-goldwasser-anthropic-lattice/?googsrc=ai-uk) držitelka Turingovy ceny, kryptografka Shafi Goldwasserová, zpomalení legitimního výzkumu nezabrání protivníkům v tom, aby učinili podobné objevy. Přístup k těmto zjištěním jsme omezili, zpřísnili jsme zabezpečení kolem našich nejschopnějších modelů a nezveřejňujeme naše metody ani přesný časový harmonogram objevů. Obě společnosti rovněž posilují ochranná opatření u svých komerčních i interních modelů, aby zabránily jejich využití k vývoji nových útoků na široce používanou kryptografii.

---

## Časová osa: fámy, popření, potvrzení

Stačil necelý týden a ze smetené fámy se stalo oficiální potvrzení:

- **30. listopadu 2026 (ráno) — Fámy:** Začaly se šířit zprávy, že AI prolomila široce používané asymetrické šifrování. Publikoval jsem článek [Konec šifrování, jak jej známe](/cs/posts/end-of-encryption/) o tom, co by prolomení základní kryptografie znamenalo.
- **30. listopadu 2026 (odpoledne) — Popření:** Rychle následovalo odmítání s tím, že fáma je nepravdivá a nové objevy se týkají něčeho jiného. Na začátek původního článku jsem proto přidal opravu.
- **2.–3. prosince 2026 — První oficiální varování:** Americké úřady ONCD, NSA a CISA vydaly společné prohlášení potvrzující, že frontier AI modely učinily matematické objevy s dopadem na dnes používanou kryptografii, a vyzvaly k okamžitému přechodu na postkvantové standardy NIST (psal jsem o tom v článku [Je čas přejít na postkvantovou kryptografii](/cs/posts/time-to-migrate-to-pqc/)).
- **5. prosince 2026 — Potvrzení:** Anthropic a OpenAI zveřejnily výše uvedené společné prohlášení, ve kterém přímo potvrzují, že výzkumníci obou laboratoří při testování nevydaných modelů nezávisle objevili matematické slabiny v internetové kryptografii — a posouvají vlastní migraci na PQC už na první polovinu roku 2027.

Při pohledu zpět na [původní článek](/cs/posts/end-of-encryption/) se ukázalo, že odpolední oprava byla ve skutečnosti mylná. Původní fámy možná nebyly přesné v detailech, ale jejich jádro bylo pravdivé.
