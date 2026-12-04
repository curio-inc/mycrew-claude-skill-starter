# Test what a release draft claims with Node.js

A valid JSON release draft can still invent a completed deployment. You can catch that mistake with Node’s built-in test runner and a small set of facts drawn from QA notes.

## Start with two notes that disagree

[Fictional QA note A and note B](../examples/release-notes-conflicting.md) describe the same three-item CSV fixture. Note A reports four lines and a header. Note B reports three lines and no header. Both leave the tested build unknown. The large-export test and the deployment remain pending.

The [reference JSON](../examples/release-evidence-reference.json) keeps both accounts under their source IDs. In that file, `null` records an explicitly unknown build. The expected values in the tests come from the QA notes, so the saved draft can change independently.

## Run the tests offline

From the repository root with Node.js 22 or later, run the [example tests](../examples/release-evidence.test.mjs).

```sh
node --test examples/release-evidence.test.mjs
```

Copy the reference file, change `production_status` from `pending` to `done`, and run the same tests on the copy.

```sh
MYCREW_DRAFT_PATH=./draft.json node --test examples/release-evidence.test.mjs
```

The deployment test should fail even though the JSON still parses. Restore the value, then either remove observation B or invent a `build_id` in note A. Each change should fail a different test. The runner exits with a failure status, which you can also use in CI.

## Try it on output from a skill

Install Release Readiness Brief in [Claude Code](../README.md#try-it-in-claude-code) or [Codex](../README.md#install-and-try-the-skill-in-codex). Ask it to read `examples/release-notes-conflicting.md`, save its draft as `draft.json` using the field structure in the reference file, and include a question for the release owner. Run the same command on your draft. Review the question and any prose separately. The five automated checks cover the structured evidence and status fields.

If you write your own skill, include one reference result and at least one valid JSON result with an incorrect claim. This makes it easy for someone else to reproduce both outcomes.

Curio maintains this exercise for [MyCrew](https://join-mycrew.com/?utm_source=github&utm_medium=referral&utm_campaign=node_release_check). You can request a free listing that links to your public GitHub skill by sending your repository and a use example to [info@join-mycrew.com](mailto:info@join-mycrew.com).

[Register here to list a Claude skill on MyCrew](https://lp.join-mycrew.com/mycrew/sell/?lang=en&destination=zip-create&utm_source=github&utm_medium=referral&utm_campaign=node_release_check).
