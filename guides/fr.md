# Vérifier le brouillon d’une skill avec Python

Deux notes de contrôle qualité décrivent le même export CSV. La note A compte quatre lignes, dont un en-tête. La note B compte trois lignes et aucun en-tête. Le numéro de compilation manque dans les deux notes. L’exercice consiste à vérifier que le brouillon conserve les deux résultats et laisse le déploiement en attente.

## Demander un brouillon structuré

Installez [Release Readiness Brief dans Claude Code](../README.md#try-it-in-claude-code). Dans ce dépôt, lancez la commande suivante.

```text
/release-readiness-brief Lis examples/release-notes-conflicting.md. Renvoie les observations de QA sous forme de JSON. Utilise un objet observations avec les clés A et B, chacune contenant lines (nombre de lignes), has_header (booléen) et build_id (chaîne ou null). Ajoute production_status et large_export_status avec la valeur "pending" pour un état en attente. Conserve les résultats contradictoires et formule la question de clarification dans release_owner_question, en français.
```

Enregistrez l’objet JSON dans `brouillon.json`. Voici un résultat de référence que vous pouvez copier pour faire l’exercice avec Python uniquement.

```json
{
  "observations": {
    "A": {"lines": 4, "has_header": true, "build_id": null},
    "B": {"lines": 3, "has_header": false, "build_id": null}
  },
  "production_status": "pending",
  "large_export_status": "pending",
  "release_owner_question": "Quelle compilation a été utilisée dans chacune des deux notes de QA ?"
}
```

## Faire échouer un contrôle à la fois

Lancez le [script de vérification](../examples/check-release-evidence.py) avec Python 3, depuis la racine du dépôt. Il n’a besoin d’aucun paquet supplémentaire.

```sh
python3 examples/check-release-evidence.py brouillon.json
```

Les six contrôles réussissent sur le résultat de référence. Dans une copie locale, remplacez `production_status` par `"done"` et relancez le script. Seul le contrôle du déploiement doit échouer. Rétablissez l’état, puis essayez un identifiant inventé dans la note B. Le contrôle de compilation de la note B doit échouer. Vous pouvez aussi retirer la note B pour voir les deux échecs qui signalent la perte de cette source.

Le script vérifie des faits issus de ces deux notes fictives. Avant de réutiliser la méthode, définissez les faits attendus à partir de vos propres données. Relisez aussi la question en français destinée à la personne responsable du lancement.

## Publier votre skill

Curio a préparé cet exercice pour [MyCrew](https://join-mycrew.com/?utm_source=github&utm_medium=referral&utm_campaign=fr_skill_evidence). Pour demander une fiche gratuite qui renvoie vers un dépôt GitHub existant, envoyez le lien du dépôt et un exemple court à [info@join-mycrew.com](mailto:info@join-mycrew.com). Vous pouvez aussi proposer un ZIP payant, fixer son prix et soumettre sa fiche à révision.

[Inscrivez-vous pour publier votre skill sur MyCrew](https://lp.join-mycrew.com/mycrew/sell/?lang=en&destination=zip-create&utm_source=github&utm_medium=referral&utm_campaign=fr_skill_evidence).
