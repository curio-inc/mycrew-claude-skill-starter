# Ověřte v Pythonu, co AI napsala o vydání

V poznámkách k testům se píše, že proběhl lokální test exportu CSV. O nasazení do produkce se teprve rozhodne. Přesto může návrh shrnutí tvrdit, že už je nasazeno. V tomto cvičení si ukážete, jak takovou změnu zachytit pomocí Pythonu.

## Spusťte test nad uloženým návrhem

Stáhněte tento repozitář a v jeho kořenové složce spusťte následující příkaz. Stačí Python 3. Po stažení souborů cvičení funguje offline.

```sh
python3 examples/check-release-evidence.py examples/release-evidence-id/claude-draft.json
```

[Dvě fiktivní poznámky od QA](../examples/release-notes-conflicting.md) uvádějí rozdílný výsledek. Poznámka A uvádí čtyři řádky včetně záhlaví, poznámka B tři řádky bez záhlaví. Ani v jedné nevíme, kterou verzi sestavení QA použilo. [Uložený výstup z Claude Code](../examples/release-evidence-id/claude-draft.json) zachovává obě pozorování a má projít všemi šesti kontrolami. Výpis je francouzsky. `OK` znamená úspěch, `ÉCHEC` označuje chybu.

## Úmyslně změňte jeden údaj

```sh
cp examples/release-evidence-id/claude-draft.json draft.json
```

V souboru `draft.json` změňte jen `production_status` z `"pending"` na `"done"` a příkaz zopakujte s novým souborem.

```sh
python3 examples/check-release-evidence.py draft.json
```

Selže jen kontrola nasazení do produkce a příkaz skončí s návratovým kódem 1. Vraťte hodnotu na `"pending"` a odstraňte z objektu `observations` celou položku B. Tentokrát uvidíte dvě chyby související s chybějící poznámkou B. Při použití v CI je návratový kód důvod k revizi výstupu.

[Kontrolní skript](../examples/check-release-evidence.py) je napsaný pro tuto konkrétní sadu poznámek. U vlastního úkolu nejdřív určete, které skutečnosti musí být doložené, a připravte příklady, na kterých má kontrola projít a selhat. Otázku pro člověka odpovědného za vydání si přečtěte zvlášť.

## Vyzkoušejte a sdílejte vlastní dovednost

[Pokyny k instalaci a zabalení](../README.md#try-it-in-claude-code) ukazují, jak si dovednost spustit v Claude Code a připravit ZIP s jedním souborem `SKILL.md`. Ukázku připravila společnost Curio pro [tržiště MyCrew](https://join-mycrew.com/?utm_source=github&utm_medium=referral&utm_campaign=cs_release_evidence). Pro bezplatný profil dovednosti z veřejného GitHubu pošlete odkaz na zdroj a krátkou ukázku na [info@join-mycrew.com](mailto:info@join-mycrew.com). U placeného ZIPu si cenu nastavujete sami.

[Zaregistrujte se a přidejte svou dovednost do MyCrew](https://lp.join-mycrew.com/mycrew/sell/?lang=en&destination=zip-create&utm_source=github&utm_medium=referral&utm_campaign=cs_release_evidence).
