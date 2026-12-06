Paused. Replaced by the root cause group view contract test.

# Brief B: Decision review

Draft v0, AI-assisted, pending security expert review.

## Ticket

**As** an L2 lead, **I want** to see how analysts acted on the AI recommendations, **so that** I can check the decisions where they disagreed and see where the AI recommendations need tuning.

Build a new screen, "Decision review", in the same app. You have no designer and no mockup. The UX rules are your designer.

## What the screen shows

Top to bottom:

1. **Screen title.**
2. **One summary row under the title.**
   - Left: a thin stacked bar. Accepted, Modified and Rejected as parts of the total. Use the same colors as the result tags in `docs/HANDOVER.md` (section 1, status and result tags; section 6, meaning by color). Do not rely on color alone: show the label or count for each part. No new npm package.
   - Right: summary tiles.
     - "AI recommendations": the number of decisions. Every decided alert had an AI recommendation (alerts without a response cannot be decided, `docs/HANDOVER.md` 8.6).
     - "Accepted", "Modified", "Rejected": each shows its count as "N of total", for example "7 of 12".
   - Counts only. No percentages, trends or scores.
   - If the stacked bar is not built, the tiles take the row alone.
3. **Filter by tile.** Clicking an "Accepted", "Modified" or "Rejected" tile filters the table to that result. Use the same selected-filter pattern as the severity filter in `docs/HANDOVER.md` (section 1, "Severity filter"; section 8.2, "Clear filter"; section 7, filter reset rules): the selected tile uses the selected filter state from `docs/HANDOVER.md` section 1 (high-contrast, with an X), and clicking the X clears the filter. Reuse this filter behavior. `docs/HANDOVER.md` has no rule for tiles or for the stacked bar: choose the nearest allowed component and log it as a deviation.
4. **Table, full page width,** one row per decision:
   - alert id and title
   - severity
   - AI recommended action (`recommended_action.type`)
   - result (Accepted, Modified, Rejected)
   - analyst action (the custom text for Modify, empty otherwise)
   - decided time (format from `docs/HANDOVER.md` 8.3)

Do not add any AI-generated text or summary to this screen.

## Where and with what

- Start from a fresh fork of the current main.
- New route in the same app: `/decision-review`. Own folder.
- Fake data only. Reuse the alerts and recorded responses in `data/`. Decisions do not exist in `data/` (the prototype keeps them in memory), so make a small fake set of decisions. It must include all three results and more than one severity. Use the decision shape from `/prototype` (`app/prototype/triage-state.ts`, type `Decision`). Mark it as fake on the screen. No AI calls, no backend.
- Build it with your own AI agent and the `ux-rules` skill (`.claude/skills/ux-rules/SKILL.md`). `docs/HANDOVER.md` v0.2 is your only UX source.
- Do not copy screens from `/prototype`: this screen does not exist there. You may reuse the data code and the shared rules code. Log what you reused.

## Do not

- Do not delete or change `app/prototype/` or `docs/HANDOVER.md`.
- Do not add third-party skills or tool files to the repo.
- Do not add npm packages without asking.
- Do not change labels or review rules (draft v0, pending security review).
- No secrets, no `.env` files, no real data.

## Priorities and time

Say your hours in the dev log before you start. Work by priority and stop when the time is over. Any stop point is a valid result.

| # | Priority | What |
|---|---|---|
| 1 | Must | Summary tiles with counts, and the table |
| 2 | Should | Click a tile to filter the table |
| 3 | Could | The stacked bar, and a link from a table row to the alert in `/prototype` (it can only open `/prototype`: the prototype cannot open a given alert from a link) |

## Log

Use `docs/handover/results/DEV-LOG-B.md`, same template as `docs/handover/DEV-LOG.md`. When the rules have no answer, make your best choice, log it as a deviation and continue. Stop and ask only if the choice would change what the user decides or sees about risk.

## Done means

1. The screen works on fake data, for the priorities you reached.
2. A reviewer cannot tell it was built without a designer: it follows `docs/HANDOVER.md` v0.2 in components, spacing, type, color, states and behavior.
3. `npm run build` and `npm run lint` pass.
4. `docs/handover/results/DEV-LOG-B.md` is filled in: hours, slice status, every question, deviation and rework, and what you reused.
5. Your work is in a branch of your fork, and you opened a pull request to my repo when you stopped.
