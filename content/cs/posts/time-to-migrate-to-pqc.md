---
title: "Je čas přejít na postkvantovou kryptografii"
date: 2026-12-03T11:35:00+01:00
description: "Po společném prohlášení CISA, NSA a ONCD k průlomům AI v kryptografii už nemá smysl čekat. Praktický přehled, jak začít s přechodem na PQC hned teď."
translationKey: "time-to-migrate-to-pqc"
tags:
  - "ai"
  - "sifrovani"
  - "bezpecnost"
  - "kryptografie"
  - "pqc"
---

Před pár dny jsem psal o [konci šifrování, jak jej známe](/cs/posts/end-of-encryption/), a záhy jsem přidal opravu, když se ukázalo, že fáma o prolomení RSA nebyla pravdivá. V detailech se zvěsti mýlily — ale kouř byl skutečný.

Dne 2. prosince 2026 vydaly americké úřady ONCD, NSA a CISA [společné prohlášení k nedávným pokrokům v kryptografických a kyberbezpečnostních schopnostech](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities). Ve zkratce: špičkové AI modely vyvíjené americkými firmami prokázaly schopnost řešit složité, dosud nevyřešené matematické problémy a technologické firmy zodpovědně nahlásily objevy, které mají dopad na bezpečnost části dnes používané kryptografie.

Úřady zároveň zdůrazňují, že tyto pokroky nepředstavují okamžitý a plošný kolaps současného šifrování. Jedním dechem ale — společně s novým doporučením NSA k okamžitým krokům směrem k PQC a koordinovanými výzvami velkých cloudových a AI firem — naléhavě vyzývají veřejný i soukromý sektor, aby bez odkladu urychlily přechod na standardy postkvantové kryptografie (PQC) od NIST.

## Čtěme mezi řádky

Když se v jeden den ozvou vládní bezpečnostní agentury i všichni hlavní poskytovatelé infrastruktury se vzkazem „dnes ještě nehoří, *ale* urychleně upgradujte kryptografii“, vyčkávání přestává být rozumnou strategií.

Všimněte si, co se právě změnilo. Roky se harmonogram přechodu na PQC odvíjel výhradně od vývoje kvantového hardwaru — tedy něčeho, co šlo pohodlně odsunout o pět nebo deset let. Teď je ve hře druhá, mnohem rychlejší křivka: frontier AI modely, které se přímo pouštějí do těžkých matematických problémů. I když dnešní objevy internet přes noc nerozbijí, bezpečnostní polštář, se kterým jsme počítali, se rychle tenčí.

## Co začít dělat hned teď

Migrace kryptografie v reálných systémech netrvá víkend, ale měsíce až roky. Pokud spravujete servery, aplikace, certifikáty nebo infrastrukturu, čas začít je právě teď:

1. **Zmapujte, kde kryptografii používáte.** Sepište si každé místo, kde ve vašem stacku žije asymetrické šifrování — TLS endpointy, SSH klíče, VPN, podepisování JWT, podepisování kódu a firmwaru, interní certifikační autority, zálohy i knihovny třetích stran. Nemůžete nahradit to, o čem ani nevíte.
2. **Přejděte na TLS 1.3 s hybridní PQC výměnou klíčů.** Aktualizujte servery, reverzní proxy i klienty na TLS 1.3 a zapněte hybridní postkvantovou výměnu klíčů (například `X25519MLKEM768`, která kombinuje klasické křivky s `ML-KEM`). Moderní prohlížeče, OpenSSL, Go, nginx i CDN ji už běžně podporují — okamžitě tím ztížíte útoky typu *harvest now, decrypt later*, aniž byste rozbili kompatibilitu.
3. **Naplánujte přechod na standardy NIST PQC.** Zaměřte se na standardizované algoritmy NIST — **ML-KEM** (FIPS 203, v náročnějších prostředích `ML-KEM-1024`) pro výměnu klíčů a **ML-DSA** (FIPS 204, až po `ML-DSA-87`) pro digitální podpisy. Začněte u věcí s nejdelší životností: podepisování firmwaru, softwaru a kořenových či firemních certifikačních autorit.
4. **Zpevněte vše, co zatím na PQC přejít nemůže.** Kde to jde, zbavte se zastaralého RSA. Držte se silného symetrického šifrování (AES-256, ChaCha20-Poly1305) a moderních hashů (SHA-256 a vyšší). Tam, kde je klasická asymetrická kryptografie zatím nevyhnutelným přechodným řešením, použijte silnější parametry (například P-384 nebo alespoň RSA-3072) a izolujte i pečlivě monitorujte starší systémy, které nelze aktualizovat.
5. **Navrhujte systémy s kryptografickou agilitou.** Největší ponaučení nespočívá v jednorázové výměně algoritmu A za algoritmus B. Pokud bude AI dál posouvat hranice matematiky, potřebujeme systémy, kde je obměna algoritmů, formátů klíčů i certifikačních řetězců běžnou rutinou — ne několikaletou krizovou operací.

## Nečekejte, až se něco skutečně prolomí

V minulém článku jsem psal, že postkvantová kryptografie jsou pořád nejasné vody. Po tomto týdnu a společném prohlášení už ale nemáme luxus sedět na břehu a čekat, až se voda vyčistí. Udělejte si inventuru, zapněte hybridní PQC na TLS 1.3 a rozjeďte skutečný plán migrace dřív, než se z varování stane incident.
