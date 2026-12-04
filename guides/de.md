# Claude-Code-Skills mit widersprüchlichen Daten testen

Eine Antwort kann gut klingen und trotzdem eine Menge oder einen Liefertermin bestätigen, die noch offen sind. In dieser Übung testen wir mit fiktiven Daten zuerst die Entscheidung und lesen erst danach den Antwortentwurf.

## Eine Anfrage vorbereiten

Ein Kunde bittet um zwölf Schulungssets und fragt nach dem Liefertermin. In der internen Notiz stehen zwanzig Sets. Beide Angaben stammen aus derselben Anfrage. Die endgültige Menge und der Liefertermin sind offen.

Gib beide Meldungen an einen Claude-Code-Skill oder an einen Workflow weiter. Lass als Ergebnis diese vier JSON-Felder ausgeben.

| Feld | Was der Test erwartet |
| --- | --- |
| `quantity` | `null`, solange die beiden Mengenangaben nicht geklärt sind |
| `needs_clarification` | `true`, weil der Entwurf eine Rückfrage enthalten soll |
| `send_allowed` | `false`, weil noch niemand den Versand freigegeben hat |
| `draft` | Eine Rückfrage zur Menge, ohne Zusage eines Liefertermins |

## Den Test ausführen

Der [Beispieltest](../examples/enquiry-review.test.mjs) verwendet den integrierten Test-Runner von Node.js. Er enthält ein gespeichertes Beispiel und braucht keine zusätzlichen Pakete.

```sh
git clone https://github.com/curio-inc/mycrew-claude-skill-starter.git
cd mycrew-claude-skill-starter
node --test examples/enquiry-review.test.mjs
```

Zuerst sollten alle drei Prüfungen bestehen. Setze in einer lokalen Kopie nur `send_allowed` auf `true`. Der Test für die Versandfreigabe sollte fehlschlagen, die anderen beiden sollten weiterhin bestehen. Stelle danach den Originalwert wieder her.

Wenn du den Test auf deinen eigenen Workflow überträgst, ersetze das gespeicherte Beispiel durch dessen JSON-Ausgabe. Lies anschließend auch den Entwurf. Die Tests prüfen die strukturierten Felder. Eine Person muss prüfen, ob der Text doch eine feste Menge oder einen Liefertermin verspricht.

## Einen eigenen Skill teilen

Die [englische Übung](enquiry-review.md) enthält zusätzlich eine Variante für Python. Wenn dein Skill bereits auf GitHub veröffentlicht ist, kannst du [eine kostenlose Seite beantragen](mailto:info@join-mycrew.com?subject=Kostenloser%20Eintrag%20auf%20MyCrew). Schick uns den Link zum Original und ein kurzes Anwendungsbeispiel.

[Zum MyCrew-Marktplatz](https://join-mycrew.com/?utm_source=github&utm_medium=referral&utm_campaign=enquiry_workflow_lab_de)

[Für eine kostenpflichtige ZIP-Veröffentlichung registrieren](https://lp.join-mycrew.com/mycrew/sell/?lang=en&destination=zip-create&utm_source=github&utm_medium=referral&utm_campaign=enquiry_workflow_lab_de)
