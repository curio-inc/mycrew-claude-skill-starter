# Prepare a three-minute agent demo with checkable evidence

Give reviewers one input they can reuse, one result they can check, and one case where a person must decide what happens next. Use public or fictional data for both runs. Record the app version and the skill version so another team can try the same example.

## Use the same screen for two runs

1. **0:00–0:30.** State the user's task and show the sample input. Point out where the user can inspect what the agent did.
2. **0:30–1:30.** Run a normal case. Open the actual result and show the input or tool result that supports a specific claim. Save the evidence that proves the claim.
3. **1:30–2:30.** Change one condition, such as a missing build ID or a conflicting test result. Show where the app displays the uncertainty and what the user can verify before continuing.
4. **2:30–3:00.** Point to the input, expected result, and instructions for repeating both runs. State which steps the agent performed and which step still requires a person.

## Rehearse with the release-evidence exercise

Open the [free browser exercise](https://curio-inc.github.io/mycrew-claude-skill-starter/). The fictional notes contain two different CSV results and neither note identifies a build. Use the baseline draft, then select the preset that marks deployment complete. The deployment check should fail even though the draft still parses.

| Claim to show | Evidence reviewers can see | Decision to leave with a person |
| --- | --- | --- |
| Local QA reported two different results for the same fixture | Note A reports four lines with a header. Note B reports three lines without one. | Ask QA which build each note describes. |
| Large-export testing and production deployment are pending | Both are marked pending in the input. The second draft changes the deployment status without adding evidence. | Check the deployment record before making a release decision. |

For a repository-based demo, run `node --test examples/release-evidence.test.mjs` from the starter repository. The [Node.js walkthrough](node-release-check.md) shows how to repeat the test against a changed draft.

## Give reviewers a small evidence sheet

| Item | What to record |
| --- | --- |
| Version and reproduction | Commit or release, skill version, and the command or screen to open |
| Normal case | Sample input, the result you expect, and where to verify it |
| Changed case | The single condition you changed and how the result should change |
| Human review | Which action needs approval and what the reviewer should inspect |

The [MyCrew marketplace](https://join-mycrew.com/?utm_source=github&utm_medium=referral&utm_campaign=hackathon_demo_evidence) has examples of how creators describe skill inputs and expected outputs. For a free listing that links to a public GitHub skill, send the repository URL and one example to [info@join-mycrew.com](mailto:info@join-mycrew.com).

[Register here to list a Claude skill on MyCrew](https://lp.join-mycrew.com/mycrew/sell/?lang=en&destination=zip-create&utm_source=github&utm_medium=referral&utm_campaign=hackathon_demo_evidence).
