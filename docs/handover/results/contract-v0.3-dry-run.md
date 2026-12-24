# Dry run of contract v0.3

23 Dec 2026. Draft, AI-assisted.

An AI agent that had not seen the project read the contract as a developer. It wrote no code. It looked for places where it cannot build, where files disagree, and where it would have to guess. It also clicked the 12 acceptance paths in the lo-fi and checked the demo data by script. This is not a test with a developer and not a security review.

**Result:** ready after fixes. All 12 paths passed in the lo-fi. No mismatch between the demo data and the contract.

| Type | Found | Examples |
|---|---|---|
| Blockers | 6 | The old brief described another screen. No layout for a cluster opened from the Alerts tab. Two answers to what scrolls |
| Contradictions | 4 | One rule cleared the filter on a breadcrumb click, another kept it |
| Guesses | 10 | Where "Show all" stands. What "alerts covered" counts |

**What changed in v0.3.1**
- New brief with the order of work and "done": `docs/handover/BRIEF-root-cause.md`.
- `behavior.md`: scroll (F9), Show all (F10), Alerts tab (A1 to A4), an empty group with a filter on (E7), two new acceptance paths (13, 14), a table of differences from the HANDOVER.
- `catalog.md`: the message must not hold the keyboard focus.
- Decided by the design lead: one scroll area, risk colors, alerts without an AI response can be decided on this screen, the order of work.
