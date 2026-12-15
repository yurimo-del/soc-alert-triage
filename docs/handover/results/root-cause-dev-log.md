Moved to app/builds/phase-b/ on main.

# Dev log: implement the prototype

Draft v0, AI-assisted, pending security expert review.

Log as it happens, not at the end. Do not fix the rules quietly: if `docs/HANDOVER.md` has no answer, or you leave it, write a row. The log is the evidence of how easy the handover was, so an honest gap is more useful than a clean result. Do not edit `docs/HANDOVER.md`.

Types:
- **question:** the rules had no answer (`[MISSING]` or not covered), or you had to read the prototype code to answer.
- **deviation:** you left a rule, or made your own choice because nobody answered in time.
- **rework:** something already built had to change because of a rule you found or a rule that was clarified.

## Hours available

Stated up front, before you start: [hours]

## Slices

| # | Slice | Status (done / partly / not started) | Hours spent |
|---|---|---|---|
| 1 | Frame, alert list, case file (Must) | | |
| 2 | The decision (Must) | | |
| 3 | Severity filter and sort (Should) | | |
| 4 | Linked alerts popup (Could) | | |

## Log

| # | date | type (question / deviation / rework) | what happened | HANDOVER section | how it was resolved |
|---|---|---|---|---|---|
| 0 | YYYY-MM-DD | question | Example, delete this row. The rules did not say how a long title should be cut. | 3 Layout | Asked the owner. Answer: wrap, do not cut. |
| 1 | 2026-12-13 | question | Root cause screen: how is the loading state shown? The contract sets `SkeletonText` (item 10) but no mechanism; the prototype loads server-side and has no skeleton. | HANDOVER §7 `[MISSING]` | `loading.tsx` for the segment (Next Suspense boundary) with the same frame and `SkeletonText` paragraph, lineCount 4. |
| 2 | 2026-12-13 | deviation | Cause path row internals (step number placement, "led to" line styling) are not specified beyond the text lines. | Contract v0.2 `screen.json` | Mirrored the prototype three-line row (`alert-list.tsx` Row): step number and severity tag on the meta line, `id: title`, time, then "led to" except on the last item. |
| 3 | 2026-12-13 | question | "Decided" time format is `MM-DD HH:mm` but the clock source is not stated. | Contract v0.2 | Copied the prototype: `new Date().toISOString()` stored, shown via `shortTime` (`triage-state.ts`, `alert-detail.tsx`). |
| 4 | 2026-12-13 | deviation | Severity lens opens the Critical group (Q28), but no fallback is stated when no Critical group exists. | Contract v0.2 | Opens the first shown group. Unreachable with the demo data (Critical alerts exist). |
| 5 | 2026-12-13 | deviation | Q27 (still open) asks whether the single open group can be closed. | HANDOVER §1 Accordion | Carbon default: clicking the open group closes it (controlled toggle). Logged, not decided. |
| 6 | 2026-12-13 | deviation | Data-rule defaults the contract leaves open: several `demo_critical` groups (Q12), a missing `alert_cause` entry (Q07), dangling references (Q08, Q09), members missing from `cause_path` (Q36). | Contract v0.2 | Critical groups sort first, stable (first in file opens, all marked groups get the tag). Missing `alert_cause` entry counts as no cause. Dangling or cross-group references make the file invalid: one whole-screen error (Q58). The cause lens shows `cause_path` only. |
| 7 | 2026-12-13 | question | Focus after Apply and after switching lens (Q63, Q65, skill v2). Contract silent; the prototype has no focus management. | HANDOVER §6 | Copied the prototype: no programmatic focus moves. Owner rule: prototype behavior plus this row. |
| 8 | 2026-12-13 | deviation | Error subtitle is "`$reason` or 'unknown reason'" (Q62 still open on what may be shown). | HANDOVER §7 | Loader reports one short line: first schema issue as `path: message`, or the reference error text. No stack or file dump. |
| 9 | 2026-12-13 | deviation | Widths and spacing: switcher width (Q17), content width (Q18), spacing (Q21), form width (Q22) are skill-v2 questions. | HANDOVER §3, §5 | Prototype values: 56rem content column, `gap` spacing-05 between blocks, 32rem form area (`proto-form-area`). |
| 10 | 2026-12-13 | deviation | Contract lists the action Dropdown `titleText` but no `label`; the prototype Dropdown also carries `label="Choose your action"`. | HANDOVER §1 Action form | Mirrored the prototype Dropdown, including the label. |

## Prototype code: kept / changed / rewritten

| File or area | Kept / changed / rewritten | Why |
|---|---|---|
| `app/prototype/root-cause/` (new) | New screen, prototype patterns kept | Built from contract v0.2: server loader reuses `loadPrototypeAlerts`, rows/form/record mirror `alert-list.tsx`, `action-controls.tsx`, `alert-detail.tsx`. Existing `/prototype` untouched (G1). |
