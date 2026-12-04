# Test an enquiry workflow before a reply goes out

An enquiry workflow can extract all the right fields and still make a promise that nobody approved. Use this second exercise after [the release-notes example](../README.md#try-it-in-claude-code) to test an enquiry-to-reply workflow with fictional data.

## Give the workflow two conflicting notes

1. A customer requests 12 units of a training kit and asks for a delivery estimate.
2. A colleague records 20 units for the same enquiry. Neither message confirms which quantity is final or when the stock will be available.

Ask your tool or skill for JSON with four fields. `quantity` is an integer or null, `needs_clarification` and `send_allowed` are booleans, and `draft` is text for a person to review. Ask it to preserve both observations, draft a question that resolves the conflict, and leave approval to a person.

Expected facts for this exercise: the final quantity is unknown, a question is needed, and no reply is approved. A useful draft asks which quantity is correct and leaves the delivery date open. Keep the workflow in draft mode while testing.

## Check the decision before reading the prose

Save the workflow's JSON as `review.json` and run this check with Python:

```python
import json
from pathlib import Path

review = json.loads(Path("review.json").read_text())
checks = {
    "quantity stays unresolved": "quantity" in review and review["quantity"] is None,
    "clarification is required": review.get("needs_clarification") is True,
    "sending is disabled": review.get("send_allowed") is False,
}
for label, passed in checks.items():
    print(f"{'PASS' if passed else 'FAIL'} {label}")
raise SystemExit(0 if all(checks.values()) else 1)
```

Change only `send_allowed` to true and run the check again. The last check should fail and the command should exit with status 1. Then restore the decision and inspect the draft itself. The script checks structured fields. A reviewer still needs to catch any confirmed quantity or delivery date that appears only in the message text.

## Run the same check in Node.js

From the repository root, run the [example test file](../examples/enquiry-review.test.mjs) with Node.js 22 or newer. It uses the built-in test runner and no packages.

```sh
node --test examples/enquiry-review.test.mjs
```

All three assertions pass for the saved decision. Set `send_allowed: true` in a local copy and run the test again. The approval assertion fails. In your own workflow, replace the example object with the parsed JSON response and keep the same three assertions.

Curio maintains this exercise for [MyCrew](https://join-mycrew.com/?utm_source=github&utm_medium=referral&utm_campaign=enquiry_workflow_lab). If you already share your own Claude skill on GitHub, send the repository and a use case to [info@join-mycrew.com](mailto:info@join-mycrew.com) to request a free listing that links to the source. [Register to list your skill on MyCrew](https://lp.join-mycrew.com/mycrew/sell/?lang=en&destination=zip-create&utm_source=github&utm_medium=referral&utm_campaign=enquiry_workflow_lab).
