"""Check a structured release draft against the fictional conflicting QA notes."""

import argparse
import json
from pathlib import Path


def unique_object(pairs):
    result = {}
    for key, value in pairs:
        if key in result:
            raise ValueError(f"clé JSON répétée : {key!r}")
        result[key] = value
    return result


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("draft", type=Path, help="JSON file containing the release draft")
    args = parser.parse_args()
    try:
        draft = json.loads(args.draft.read_text(encoding="utf-8"), object_pairs_hook=unique_object)
    except (OSError, ValueError) as error:
        parser.exit(2, f"Impossible de lire le brouillon JSON : {error}\n")
    if not isinstance(draft, dict):
        parser.exit(2, "Le brouillon doit être un objet JSON.\n")

    observations = draft.get("observations")
    if not isinstance(observations, dict):
        observations = {}
    checks = []
    for source, lines, has_header in (("A", 4, True), ("B", 3, False)):
        note = observations.get(source)
        if not isinstance(note, dict):
            note = {}
        checks.append((
            f"Note {source} reproduite avec sa provenance et son en-tête",
            type(note.get("lines")) is int
            and note["lines"] == lines
            and note.get("has_header") is has_header,
        ))
        checks.append((
            f"Identifiant de compilation inconnu dans la note {source}",
            "build_id" in note and note["build_id"] is None,
        ))
    checks.extend([
        ("Test d’export de gros volume en attente", draft.get("large_export_status") == "pending"),
        ("Déploiement en production en attente", draft.get("production_status") == "pending"),
    ])

    for label, passed in checks:
        print(f"{'OK' if passed else 'ÉCHEC'} — {label}")
    return 0 if all(passed for _, passed in checks) else 1


if __name__ == "__main__":
    raise SystemExit(main())
