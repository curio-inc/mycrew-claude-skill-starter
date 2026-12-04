# Release-Readiness Brief: Inventory export CSV header (DRAFT for review)

## Change
- **Before:** The inventory export wrote its CSV header more than once.
- **After (proposed fix):** The header is written once.
- The notes call this a *proposed* fix. They don't say whether it has been merged.

## Verified
| Observation | Where observed |
|---|---|
| A fixture with 3 fictional items produced 4 lines: one header plus 3 item rows. | Local test fixture only |

- **Staging:** None recorded.
- **Production:** None recorded.

## Pending
- **Large exports:** Still to be tested.
- **Production deployment:** Still pending, so deployment is unconfirmed.
- **Staging verification:** Not mentioned in the notes, so status is unknown.

## Questions for the release owner
- Has the proposed fix been merged, or is it still under review?
- Is there a staging check planned before production, or does the release go straight to production after the large-export test?
- What counts as a "large" export for the pending test (row count or file size)?

---
*This draft uses only `examples/release-notes.md`. The only test result so far is the 3-item local fixture.*
