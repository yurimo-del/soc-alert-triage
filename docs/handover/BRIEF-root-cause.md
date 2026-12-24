# Brief: root cause clusters

24 Dec 2026. Draft, AI-assisted, pending security expert review. This brief replaces `BRIEF-B.md` and the v0.2 build.

## Ticket

**As** a SOC analyst, **I want** to see many alerts as a small number of clusters with one root cause, **so that** I can decide for a whole group, check what was decided, and undo it.

## Read in this order

1. Click through the lo-fi for ten minutes: `/lofi/root-cause-clusters.html` (file `public/lofi/root-cause-clusters.html`).
2. `docs/handover/contracts/root-cause-group-view/behavior.md`. This is the main file: what happens after each click.
3. In the same folder: `screen.json` (structure), `catalog.md` (Carbon components), `open-questions.md` (what is open and what to build for now).
4. `docs/HANDOVER.md` for look and spacing. Where this screen differs: `behavior.md`, section 12.

The lo-fi shows behavior, not look. Its placeholder texts are not content: build only what the contract lists.

## Where and with what

- Branch `root-cause-v0.3` from the current `main`.
- Route `/prototype/root-cause`, in a new folder `app/prototype/root-cause/` with its own CSS file.
- Data: `data/demo-clusters.json` only. Synthetic. No AI calls, no backend.
- If the page reads the data file at runtime, add the file for this route to `outputFileTracingIncludes` in `next.config.ts`.
- Reuse your Phase A code, see the next section. You may also reuse code from `app/prototype/` and `app/builds/phase-b/`. Log what you reused.

## Do not build this again

The Alerts tab is the screen you already built in Phase A: a list on the left, the alert panel on the right. The lo-fi shows only a simple placeholder of it. Do not copy the placeholder and do not start from zero.

- Copy the list, the panel, "View more", the linked alerts popup and the decision form from `app/builds/phase-a/` into the new folder and connect them to the new data. The original files stay unchanged.
- The same panel stands inside a cluster, so you need it already in step 1. The Alerts tab itself is step 2.
- What is different from Phase A: `behavior.md`, rules A1 to A5 and D1 to D3.
- Most of the panel will be empty with the demo data. This is expected. Do not invent content to fill it.

New in this build are the clusters: cards, navigator, cluster list, cause path, group decision, Undo.

## Do not

- Do not change the existing files in `app/prototype/` and `app/builds/`, or `docs/HANDOVER.md`.
- Do not add npm packages without asking.
- Do not change risk, severity, causes or actions in the data. Security questions stay open for the experts.
- No secrets, no `.env` files, no real data.

## Order of work

Write your hours in the dev log before you start. Work from the top and stop when the time is over. Each finished step is a valid result.

| Step | Priority | What | Acceptance paths |
|---|---|---|---|
| 1 | Must | By risk: 4 cards, navigator, cluster list, cluster view, decision for one alert and for a cluster, Reject, Custom action, message, Undo, loading and error. The three tiles show numbers only | 1, 2, 5, 6, 7, 8, 9, 12 |
| 2 | Should | By count, tiles as filters, risk pills, Alerts tab | 3, 4, 10, 13, 14 |
| 3 | Could | Search | 11 |

In step 1 there are no tabs yet, and the button "Go to alerts outside clusters" (E3) is left out.

## When the contract has no answer

Log the question. Take the behavior of the lo-fi, and if it has no answer either, make your best choice and log it as a deviation. Stop and ask only if the choice changes what the user decides or sees about risk.

## Done means

1. The acceptance paths of every step you finished pass (`behavior.md`, section 11).
2. It uses Carbon and the look of `docs/HANDOVER.md`.
3. `npm run build` and `npm run lint` pass.
4. `docs/handover/results/DEV-LOG-root-cause-v0.3.md` is filled in: hours, steps, questions, deviations, rework, what you reused.
5. A pull request to `main` is open.
