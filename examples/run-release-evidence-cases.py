"""Reproduce the fictional QA checks without contacting a model."""

import json
import os
from copy import deepcopy
from pathlib import Path
import subprocess
import sys
import tempfile


root = Path(__file__).resolve().parents[1]
reference = (root / "examples/release-evidence-reference.json").read_text(encoding="utf-8")
original = json.loads(reference)
deployment = {**original, "production_status": "done"}
missing = deepcopy(original)
del missing["observations"]["B"]
build = deepcopy(original)
build["observations"]["A"]["build_id"] = "fictional-build"
duplicate = reference.replace(
    '"production_status": "pending"',
    '"production_status": "done", "production_status": "pending"',
)
cases = [
    ("reference", reference, 0, 0),
    ("production marked done", json.dumps(deployment), 1, 1),
    ("QA note B removed", json.dumps(missing), 1, 1),
    ("build ID invented", json.dumps(build), 1, 1),
    ("duplicate status key", duplicate, 2, None),
]

with tempfile.TemporaryDirectory() as directory:
    draft = Path(directory) / "draft.json"
    print("case\tpython exit\tnode exit")
    for name, source, expected_python, expected_node in cases:
        draft.write_text(source, encoding="utf-8")
        python = subprocess.run(
            [sys.executable, str(root / "examples/check-release-evidence.py"), str(draft)],
            check=False, capture_output=True, text=True,
        )
        if python.returncode != expected_python:
            raise SystemExit(f"{name}: expected Python exit {expected_python}\n{python.stdout}{python.stderr}")
        node_result = "skipped"
        if expected_node is not None:
            node = subprocess.run(
                ["node", "--test", str(root / "examples/release-evidence.test.mjs")],
                env={**os.environ, "MYCREW_DRAFT_PATH": str(draft)},
                check=False, capture_output=True, text=True,
            )
            if node.returncode != expected_node:
                raise SystemExit(f"{name}: expected Node exit {expected_node}\n{node.stdout}{node.stderr}")
            node_result = str(node.returncode)
        print(f"{name}\t{python.returncode}\t{node_result}")
