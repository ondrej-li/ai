---
title: "Proč AI neudělá z každého programátora"
date: 2026-12-13T14:55:00+01:00
description: "Odstranění syntaxe z každého programátora neudělá. Temperament, prokletí znalosti, token maxxeři i filtr radosti drží tvůrce a uživatele oddělené."
lede: "Odstranění syntaxe z neprogramátorů softwarové inženýry neudělá a pálit miliony tokenů denně neznamená, že je vývoj softwaru „vyřešený“. Mezi lidským temperamentem, prokletím znalosti, evangelisty honícími se za statusem a prostou touhou vyhnout se práci bez radosti tu propast mezi tvůrci a uživateli zůstane."
translationKey: "why-ai-wont-turn-everyone-into-a-programmer"
aiAssisted: true
tags:
  - "ai"
  - "programovani"
  - "vibe-coding"
  - "spolecnost"
---

Jednou z nejoblíbenějších předpovědí éry AI je, že vývoj softwaru půjde stejnou cestou jako automobilismus. Koňské povozy nahradila auta, vypráví se v tomhle přirovnání, a najednou se řidičem stal každý. Odstraňte bariéru programovacích jazyků, nechte lidi popsat v běžné řeči, co chtějí, a z každého bude vývojář — takže tradiční programátoři zůstanou bez práce a nezaměstnatelní.

Je to líbivá analogie, ale míjí podstatu téměř ve všech směrech.

## Řidiči, mechanici a špatná polovina analogie

Historicky auta skutečně vytvořila miliony nových řidičů — za volant usedlo mnohem víc lidí, než kolik jich kdy vlastnilo nebo řídilo povoz. Stalo se to proto, že automobilové inženýrství postupně schovalo surovou mechaniku za standardizované rozhraní: volant, dva pedály a automatickou převodovku. K bezpečnému ovládání stroje pak stačilo pár týdnů autoškoly.

Co se ale nestalo, je, že by se z těch milionů řidičů stali mechanici, konstruktéři podvozků nebo dopravní inženýři. Stali se operátory omezeného stroje.

U softwaru to není jiné. Ovládat nástroj a navrhovat jej jsou dvě zcela odlišné činnosti a propast mezi nimi sahá hlouběji než k samotné technice. Koření v temperamentu a tréninku. Lidé, kteří nemají sklon přemýšlet v systémech — a nemají žádný zájem projít si obdobou autoškoly, aby se to naučili — nezačnou najednou tvořit spolehlivý software jen proto, že se vstupní jazyk změnil z Pythonu na běžnou řeč.

## Specifikace je pořád programování

Předpoklad za tezí „programovat bude každý“ zní, že skutečnou překážkou byla syntaxe. To si plete psaní na klávesnici s přemýšlením.

Lidský jazyk funguje v každodenním životě tak dobře právě proto, že je vágní, kontextový a plný nevyslovených předpokladů. Software je pravý opak: k nejednoznačnosti je naprosto neúprosný. Pokud má vzniknout cokoli víc než demo na jedno použití, musí někdo domyslet přechody stavů, okrajové případy, způsoby selhání, hranice oprávnění a integritu dat. Většina lidí takhle přemýšlet nechce a ztratí trpělivost v okamžiku, kdy se AI začne vyptávat na upřesnění nebo tiše hádat špatně.

Ještě horší je, že software svá selhání skrývá způsobem, jakým to auta nikdy nedělají:

- **Řízení dává okamžitou fyzickou zpětnou vazbu.** Špatně odhadnete zatáčku nebo přeřadíte v nevhodnou chvíli a během vteřin vám to chcípne v křižovatce nebo vezmete obrubník. Okamžitě víte, že jste udělali chybu.
- **Software selhává tiše.** Špatná architektura, race conditions, N+1 dotazy, tiché poškozování dat i zející bezpečnostní díry vypadají první den úplně stejně jako čisté inženýrství. Rozhraní se vykreslí, tlačítko kliká a hlavní scénář funguje.

Bez hlubších mentálních modelů — jak selhávají sítě, jak se rozjíždí stav, jak se dá obejít autentizace — nemá neprogramátor žádný způsob, jak zkontrolovat, co agent právě vygeneroval. Nemůžete AI zadat prompt, aby opravila třídu chyb, o jejíž existenci vůbec netušíte.

## Prokletí znalosti a neviditelná zeď

Jedním z důvodů, proč se tento mýtus šíří tak snadno, je dobře popsané kognitivní zkreslení uvnitř samotného oboru: prokletí znalosti (a jeho blízký příbuzný, slepá skvrna experta). Jakmile nějaké oblasti rozumíte do hloubky, váš mozek ztrácí schopnost přesně si vybavit, jaké to je jí nerozumět.

Zkušení inženýři se podívají na moderní kódovací agenty, za odpoledne rozjedou funkční službu a usoudí, že „tohle teď zvládne každý“. Přitom úplně vymažou roky pokusů a omylů, studia, rozbitých nasazení a probdělých nocí, které jim vybudovaly intuici. Zapomínají, že vědí, na co se agenta zeptat, kdy jeho výstup odmítnout a kde jsou zakopané miny, právě díky těmto letům.

Vstupní bariéra na profesionální IT trh — jakmile se posunete za statické weby a základní e-shopy — je stále mimořádně strmá. Produkční systémy žijí ve světě databázových migrací, správy identit, souběžnosti, observability, záloh a bezpečnostních hranic. AI zkracuje čas, který zkušený inženýr potřebuje k překonání tohoto terénu. Nesrovnává horu se zemí pro někoho, kdo stojí na jejím úpatí bez mapy.

## Token maxxeři a iluze „vyřešené“ profese

Jestli prokletí znalosti vysvětluje, proč část veteránů podceňuje vstupní bariéru, pak mnohem hlasitější skupina vysvětluje, proč sociálním sítím dominuje narativ o zbytečnosti programátorů: token maxxeři.

Pokaždé, když přijde nová nablýskaná technologie, přitáhne třídu evangelistů, kteří z brzkého přijetí udělají soutěž o morální a intelektuální převahu. Viděli jsme to v každém předchozím hype cyklu a vidíme to znovu teď. Token maxxeři tráví celé dny orchestrací agentů, chlubí se měsíčními účty za API a každý víkend vypustí novou aplikaci nebo micro-SaaS. Protože řada z nich vůbec neumí prodej, distribuci ani pochopení skutečných problémů trhu, skončí na hromadách vygenerovaného softwaru s nulou platících zákazníků.

Když nikdo nekupuje to, co jste postavili, stává se kázání o revoluci nejbližším zdrojem uznání. Vytrubovat do světa, že tradiční inženýrství je mrtvé — a že každý, kdo je vůči hypeu skeptický, je tvrdohlavý dinosaurus — je snadný způsob, jak zaujmout nadřazenou pozici, aniž byste kdy museli prokázat, že váš software přežije kontakt se skutečnými uživateli.

Co ale dělá současný cyklus opravdu těžko čitelným, je fakt, že AI není prázdný trik. Na rozdíl od prázdných módních vln z minulosti přinášejí kódovací agenti skutečnou, hmatatelnou hodnotu. Dema doopravdy fungují. Prototypy doopravdy běží. Když spojíte nepopiratelný, viditelný výstup s extrémně hlasitou subkulturou, která agresivně zaměňuje objem spálených tokenů za mistrovství, vznikne silná optická iluze: že vývoj softwaru je „vyřešený“ a že profesionální programátoři jsou na krátkém odpočtu k nezaměstnanosti a neuplatnitelnosti.

Ve skutečnosti to, že vygenerujete deset neudržovaných aplikací, které nikdo nepoužívá, dokazuje jen to, že psát kód je dnes levné. Neříká to vůbec nic o vyřešení těžkých částí inženýrství — ani o tom, jak postavit něco, na co se lidé skutečně spoléhají.

## Filtr radosti (aneb proč vyhrává „lenost“)

I kdybychom dali stranou temperament, složitost produkčních systémů i internetové siláctví, zůstává mnohem jednodušší lidská realita, kterou většina technologických předpovědí přehlíží: lidé nechtějí dělat práci, která jim nepřináší radost.

Dalo by se tomu říkat lenost, ale ve skutečnosti jde o něco mnohem racionálnějšího než nechuť dělat cokoli. Jde o odmítnutí trávit svůj omezený čas činnostmi, které nemáte rádi, pokud si můžete dovolit zaplatit někomu jinému, aby je vyřešil za vás.

Dvacetiletý globální experiment na tohle téma už máme za sebou — jmenuje se YouTube. Bezplatné návody, levné nářadí a online manuály zpřístupnily základní instalatérství, údržbu auta, vaření od nuly, šití i rekonstrukce bytu téměř každému trochu šikovnému dospělému. Přesto jsou restaurace plné, automechanici mají plno na týdny dopředu a lidé s radostí platí cizím lidem za smontování skříně z krabice. Schopnost nikdy nebyla úzkým hrdlem. Tím byla radost.

Technologové a token maxxeři neustále promítají vlastní psychologii na zbytek světa. Pokud milujete kutilství, automatizaci drobností a pálení tokenů o půlnoci, připadají vám kódovací agenti jako superschopnost. Pokud jste zubař, manažer logistiky nebo majitel malé firmy, pak promptování, testování a ladění vlastní aplikace na rezervace není žádné zmocnění — je to neplacená druhá práce.

A drobný záblesk novosti, který neprogramátor zažije při vygenerování aplikace první den, se vypaří ve chvíli, kdy se druhý den něco rozbije. Když lidé platí měsíční poplatek za nudný SaaS nebo si najmou specialistu, neplatí ve skutečnosti za řádky kódu. Kupují si dvě věci, které vám DIY nástroje s AI nedají: právo nezajímat se o to, jak to funguje, a někoho jiného, kdo nese odpovědnost, když to selže.

## Excel, ne automobil

Pokud chceme historickou paralelu, která skutečně napovídá, kam tohle směřuje, tabulkové procesory jsou mnohem přesnější než auta.

Když přišly VisiCalc a Excel, opravdu vložily sílu programování do rukou milionů neprogramátorů. Účetní, analytici i manažeři začali psát vzorce, podmínky a vyhledávání. Nestali se z nich softwaroví inženýři a nepřipravili softwarové inženýry o práci. Místo toho vytvořili obrovskou vrstvu neformálního, osobního a oddělením vlastněného softwaru — hodně z něj bylo skutečně užitečného a hodně z něj bylo pověstně křehkého, dokud to nepřerostlo únosnou mez, tiše se to nerozbilo a nemuselo se to předat skutečným inženýrům k pořádnému přepsání.

AI je Excel nafouknutý na univerzální aplikace. Celkový objem kódu na světě exploduje, token maxxeři budou dál plnit internet polodokončenými projekty a menší skupina iniciativních inženýrů, které řemeslo skutečně baví — a chápou, co se děje po prvním dni — bude dramaticky produktivnější.

Všichni ostatní budou dál dělat to, co lidé dělali vždycky: s radostí zaplatí někomu jinému, aby za ně vyřešil ty části života, o které nemají žádný zájem, úplně lhostejní k tomu, jestli kód za oponou napsal člověk, nebo agent.
