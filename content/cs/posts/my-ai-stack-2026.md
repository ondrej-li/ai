---
title: "Můj AI stack v roce 2026"
date: 2026-12-01T13:00:00+01:00
description: "Můj AI vývojářský stack pro rok 2026 — kódovací agenti, ceny, VPS u Hetzneru za 12,69 €, sestavování webových a Apple aplikací i agent pro správu serveru."
translationKey: "my-ai-stack-2026"
tags:
  - "ai"
  - "agenti"
  - "nastroje"
  - "vps"
---

Tohle je můj AI vývojářský stack v roce 2026 — včetně cen a zkušeností z praxe.

## Jak generuji kód

- **Claude Code (200 $/měsíc):** Můj hlavní tahoun pro seriózní práci. Je drahý, ale brutálně produktivní. Programuje mnohem lépe než já a jen zřídka potřebuje moje zásahy. Jediný háček, jak už jsem zmínil, je cena — abyste s ním zvládli udělat něco smysluplného, musíte platit 200 dolarů měsíčně.
- **Antigravity (10 $/měsíc díky Black Friday akci):** Prakticky stejný výkon — možná o chlup horší, ale pořád na úrovni Claude Opus, a možná dokonce blízko Fable — za zlomek ceny. Za 10 dolarů měsíčně dostanu nejen Antigravity se štědrými limity, které se pravidelně resetují, ale i Gemini CLI, NotebookLM, pořádný kus cloudového úložiště, Flow a spoustu dalšího.
- **DeepSeek (záloha):** Když mi dojdou tokeny, přepnu na DeepSeek. Je směšně levný, a přesto minimálně v programování pořád srovnatelný s Claude Opus. A samozřejmě je DeepSeek integrovaný přímo do Claude Code, takže rozhraní i workflow zůstávají stejné.

## Kde generuji kód

Momentálně používám VPS s 8 GB RAM a 40 GB SSD od Hetzneru za 12,69 € měsíčně — včetně záloh a prakticky neomezeného datového provozu. Díky tomu mi agenti mohou běžet 24/7, a cena přitom zůstává rozumná. Ostatně přesně tam zrovna píšu i tento článek: v editoru `vim` na VPS uvnitř `tmux`.

Na serveru běží Debian se všemi vývojářskými nástroji, které reálně potřebuji — kromě Xcode pro moje iOS a macOS aplikace, což mě přivádí k dalšímu bodu.

## Jak sestavuji aplikace

Moje aplikace spadají do dvou kategorií:

- **Webové aplikace:** Sestavují se přímo na VPS. Žádný Docker, žádné složité CI — jen samotný server a standardní nástroje.
- **iOS a macOS aplikace:** Protože na VPS běží Debian, aplikace pro Apple na něm nesestavím a používám místo toho GitHub Actions runnery. Open-source projekty mají neomezené bezplatné CI runnery a zvládnou rovnou nasazovat do App Store Connect i publikovat `.dmg` balíčky na GitHubu. Privátní projekty jsou placené, i když mají také nějakou bezplatnou kvótu.

## Bonus na závěr

O samotnou VPS se mi stará vlastní agent. Hlídá server, řeší základní údržbu a navíc poslouchá na e-mailovém serveru, takže si s ním mohu jednoduše psát. Dvakrát denně mi pošle souhrn, abych byl v obraze, a o nic dalšího se nemusím starat.

A to je v zásadě všechno. Když přece jen potřebuji něco udělat ručně, sáhnu po editoru `vim`, pro správu verzí používám `git` a v příkazové řádce `zsh` se vším všudy.
