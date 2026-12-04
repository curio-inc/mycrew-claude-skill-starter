---
name: release-readiness-brief
description: Draft a release readiness brief from change notes and test evidence. Use when a team needs to describe what changed, what was verified, and what still needs to happen before release.
---

Turn the supplied change notes into a short brief with three sections.

1. **Change** describes the behavior before and after the fix, using only the supplied notes.
2. **Verified** records each observed result and where it was observed. Keep test fixtures, staging, and production distinct.
3. **Pending** lists remaining checks or rollout steps. Retain explicitly unknown or pending statuses. If deployment evidence is absent, report it as unconfirmed.

Use only the supplied content. Report conflicting evidence as a question for the release owner. Produce a draft for review.
