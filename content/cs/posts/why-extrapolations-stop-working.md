---
title: "Proč extrapolace přestávají fungovat"
date: 2026-12-08T09:20:00+01:00
description: "Od hrubé síly k AI v kryptografii: proč staré odhady o bezpečnosti P-256 a RSA-2048 přestávají platit, když do rovnice vstupuje umělá inteligence."
translationKey: "why-extrapolations-stop-working"
tags:
  - "ai"
  - "sifrovani"
  - "bezpecnost"
  - "kryptografie"
  - "pqc"
---

Kolem bezpečnosti dnešní kryptografie – hlavně eliptických křivek (jako **P-256**) a **RSA-2048** – se množí články, které nejnovější zprávy zlehčují. Zvlášť výrazně to jde slyšet z prostředí kolem kryptoměn (Bitcoin, Ethereum a podobně), což má své jasné důvody. Kdyby se lidé začali bát, že jim pod rukama mizí jistota, dopadá to přímo na důvěru v celý ten byznys a ekosystémy.

Když se podíváme, jak to ti lidé většinou podávají, opírají se zhruba o dva hlavní argumenty:

* **„Pořád je to daleko“:** Tvrdí, že i přes nové poznatky je reálné prolomení pořád hodně daleko – dřív se mluvilo o stovkách let, dnes se často říká, že i s tím novým výzkumem to pořád nebude hned.
* **„Už jsme to zažili mnohokrát“:** Připomínají, že se schémata v historii už několikrát měnila, když se ukázalo, že už nejsou to pravé ořechové – prostě se aktualizovaly systémy a jelo se dál.

Jenže oba tyhle argumenty mají jednu zásadní slabinu: vycházejí z toho, že zítřek bude víceméně kopírovat včerejšek. A do toho celého teď vstupuje umělá inteligence.

## Jak se dřív prolamovaly šifry a jak se odhadovalo, co vydrží

Když vezmeme vývoj po „Churchillově době“, začátek byl úplně přímočarý. Prostě se pustila smyčka a zkoušely se kombinace klíčů – čistá hrubá síla (`brute force`). Hned bylo jasné, že tohle je nejpitomější a nejmíň efektivní cesta, takže to trvalo jen chvilku. Rychle se začalo hledat, jak smyčku zoptimalizovat: koukat na slabá místa, opakující se věci, frekvence znaků nebo sekvencí, běžná slova a systematicky vyřazovat to, co nemá smysl zkoušet.

Po téhle ose se pak jelo dlouho. V běžném uvažování se to často bralo přes dvě věci:

* **Rychlost výpočetního výkonu:** V řeči hardware se tradičně bral jako orientační měřítko exponenciální růst (třeba Moorův zákon), i když u velkých klíčových prostorů hraje roli kombinatorika a u kvantových algoritmů (třeba Shorův algoritmus u faktorizace a diskrétního logaritmu) se mění samotná složitost.
* **Optimalizace a lidský zásah:** Hledání chytřejších cest, jak úlohu zjednodušit nebo zrychlit. Někdy je to postupné ladění, jindy přijde skoková změna nebo se dlouho nehne nic.

Na tomhle základu se pak dělaly odhady typu „tohle vydrží stovky let“. Jsou to často hodně hrubé odhady, někdy až skoro nesmyslné, když se vezmou do důsledku – ale lidem na nich stojí velká část důvěry a klidu.

## Co mění vstup AI: konec pohodlných odhadů

To hlavní, co potřebujeme předat dál, je prosté: **vstup AI do téhle rovnice to všechno staví na hlavu.**

Když odhadujeme, jak dlouho bude trvat, než se něco prolomí, opíráme se o to, co dnes známe, jak rychle se věci hýbou a co zvládneme vymyslet. Jenže u AI narážíme na dvě velké neznámé:

* **Nevíme, jak rychle se bude AI zlepšovat:** Nemáme žádnou spolehlivou křivku, která by jistila, že tempo zůstane stejné jako dřív.
* **Nevíme, co všechno AI vymyslí a jaké cesty najde:** Nejde jen o další rychlejší železo. Jde o to, jak dokáže procházet hypotézy, hledat souvislosti, odhalovat slabiny nebo poskládat věci, které by lidem trvaly mnohem déle nebo je vůbec nenapadly.

Proto staré hrubé odhady ztrácejí půdu pod nohama. Extrapolovat minulost na situaci, kdy do hry vstupuje AI, znamená malovat si jistotu z rovnice, které se mění samotné proměnné.

## Kde stojíme v reálu

Když se podíváme na fakta, je dobré držet se při zemi a nepřidávat zbytečnou paniku ani zbytečné konejšení:

* **Post-kvantová migrace už běží:** NIST už vydal post-kvantové standardy (například **ML-KEM** / FIPS 203, **ML-DSA** / FIPS 204 a **SLH-DSA** / FIPS 205) a v **NIST IR 8547** nastavil útlum kvantově zranitelných algoritmů veřejných klíčů po roce 2030 a zákaz po roce 2035, přičemž se řeší další zpřesňování a urychlování harmonogramu.
* **AI už v tom hraje roli, ale žádný instantní konec světa se nekoná:** V poslední době se objevují různé nepotvrzené zvěsti o prolomení RSA-2048, ale zároveň reálný výzkum ukazuje, že AI umí pomáhat s hledáním zranitelností, analýzou i formálním ověřováním – zatímco nasazené standardy jako ML-KEM a ML-DSA prolomené nejsou.
* **Historické srovnání pokulhává:** Že se šifry v minulosti měnily, je pravda – jenže dnes je jiná rychlost, jiná provázanost systémů i jiná dynamika vývoje.

Závěr je jasný: nespoléhat se na to, že si jen natáhneme starou křivku do budoucna. U AI se rovnice mění za pochodu a právě to dělá staré odhady mnohem křehčími, než se na první pohled zdá.
