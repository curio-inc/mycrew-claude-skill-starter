# Test een CSV-opschoonskill met twee Nederlandse bedragen

Een Duitse of Nederlandse decimale komma kan bij het inlezen van een CSV stilletjes als een duizendtalscheiding worden behandeld. Test daarom de uitvoer van je skill met een klein bestand waarvan je de juiste uitkomst zelf kunt narekenen.

## Geef je skill drie rijen

Sla dit op als `invoer.csv`. De gegevens zijn fictief.

```csv
id;bedrag;datum
A001;12,50;04-12-2026
A002;2,75;05-12-2026
A003;;06-12-2026
```

Vraag je skill om `uitvoer.csv` te maken met dezelfde kolommen, komma’s als veldscheiding, een punt in de bedragen en ISO-datums (`JJJJ-MM-DD`). Laat het ontbrekende bedrag leeg en behoud de drie rijen en hun ID’s. Vraag ook om een korte toelichting op wat er is veranderd.

## Controleer de waarden met Python

Voer dit uit in de map met `uitvoer.csv`. De standaardbibliotheek is voldoende.

```sh
python3 - <<'PY'
import csv
from pathlib import Path

with Path('uitvoer.csv').open(encoding='utf-8-sig', newline='') as file:
    records = list(csv.DictReader(file))

expected = [
    {'id': 'A001', 'bedrag': '12.50', 'datum': '2026-12-04'},
    {'id': 'A002', 'bedrag': '2.75', 'datum': '2026-12-05'},
    {'id': 'A003', 'bedrag': '', 'datum': '2026-12-06'},
]
if records != expected:
    raise SystemExit(f'FAIL: de uitvoer wijkt af: {records!r}')
print('PASS: bedragen, datums, ID’s en de lege cel kloppen')
PY
```

Verander alleen `12.50` in `1250` en voer de controle opnieuw uit. De fout moet zichtbaar worden. Herstel de waarde en probeer daarna de lege cel te vervangen door `0`. Zo controleer je ook dat je skill een ontbrekend bedrag niet invult.

## Deel een skill die anderen kunnen uitproberen

Neem het voorbeeldbestand, de verwachte uitvoer en één controlecommando op in je repository. Vermeld wat de skill nodig heeft en welke bestanden hij schrijft. De [hoofdhandleiding](../README.md#package-the-skill) laat zien hoe je een skill als ZIP verpakt.

Curio beheert [MyCrew](https://join-mycrew.com/), een marktplaats voor Claude Skills. Voor een gratis vermelding met een link naar je GitHub-bron kun je de repository en een gebruiksvoorbeeld mailen naar [info@join-mycrew.com](mailto:info@join-mycrew.com). We kunnen je vermelding in het Japans maken en je skill onder de aandacht brengen bij Japanse ontwikkelaars. Bij een betaalde ZIP kun je per skill een [verwijzingsvergoeding](https://join-mycrew.com/guides/referral-fees/) instellen.

[Registreer hier om je Claude-skill op MyCrew te plaatsen](https://lp.join-mycrew.com/mycrew/sell/?lang=en&destination=zip-create&utm_source=github&utm_medium=referral&utm_campaign=nl_csv_skill_test)
