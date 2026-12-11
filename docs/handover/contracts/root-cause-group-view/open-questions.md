# Open questions: root cause group view

Draft v0.2, AI-assisted, pending security expert review.

What the rules could not decide. Items 1 to 5 change what a user decides or sees about risk, so they are not guessed in the build; show the action form as a demo only.

Two numberings are used. Items 1 to 13 are the original questions of this file. **Q01 to Q74** are the questions of the dry run (`docs/handover/results/root-cause-dry-run.md`), and **G1 to G10** are its pre-implementation gate decisions.

## Items 1 to 13

| # | Question | Looked in | What the contract does for now | Owner | Status |
|---|---|---|---|---|---|
| 1 | What does "Apply to group" do to the member alerts? | HANDOVER §2, §8.5 (per alert only) | Member alerts stay as they are. The decision is recorded on the group only. | Security reviewer | Open |
| 2 | Who may apply a group action? | HANDOVER (no roles) | Not decided. No analyst name is shown, as in §8.4. | Security reviewer | Open |
| 3 | Can a group decision be undone? | HANDOVER §8.4 (`[MISSING]` for alerts too) | No undo, same as an alert decision. | Security reviewer | Open |
| 4 | What does "led to" mean, and who confirms it? | none | Shown as written in synthetic data, with the label "Synthetic, not expert-validated." No claim of proven causality. | Security reviewer | Open |
| 5 | May users edit grouping rules? | none | No. Grouping is read from `data/demo-root-cause.json`. | Security reviewer | Open |
| 6 | Button label on a group: HANDOVER §2 says to name the action, the brief says "Apply to group". | HANDOVER §2 | Keep "Apply to group". It continues "Apply" from the prototype (the label shown while nothing is chosen, §2). | Design lead | Decided |
| 7 | Kind of the group button. HANDOVER maps kind to Accept, Modify and Reject only. | HANDOVER §2 | `primary`. | Design lead | Decided |
| 8 | How is the critical point marked (colour, word, position)? | HANDOVER §6 (tag colours only) | The critical group is first and open by default in the cause lens. Its `Tag` has the word "Critical point" and type `cyan`, which is not a severity or status colour in HANDOVER §1. The tag sits in the group header and shows when the group is closed (G3, v0.2). | Design lead | Decided |
| 9 | Alerts with no cause: where do they show in the "By cause" lens? | none | One group "No cause assigned", built from `alert_cause: null`. It lists its alerts with the same alert list as the severity lens (v0.2, Q35). | Design lead | Decided |
| 10 | Loading state and page-level error. | HANDOVER §7 (`[MISSING]`) | `SkeletonText` and `InlineNotification`. A broken data file gives one error for the whole screen (Q58). | Design lead | Decided |
| 11 | Cause path component: `ProgressIndicator` or something else? | HANDOVER §1 (no chain pattern) | Ordered `ContainedList`, same component as the severity lens, with a "led to" line between items. | Design lead | Decided |
| 12 | How is a synthetic source labelled for group data? | HANDOVER §7 (recorded responses only) | "Synthetic, not expert-validated." in the group header in the cause lens (G5, v0.2). | Design lead | Decided |
| 13 | Action control on a group: the brief for this fix says "not Dropdown", but HANDOVER §1 ("Action form") and §2 use `Dropdown` titled "Action". | HANDOVER §1, §2 | Dropdown titled Action, same as HANDOVER section 1 and 2. Decided. | Design lead | Decided |

## Decisions from the dry run (v0.2)

All owner Design lead, status Decided, unless the Status column says more. "Closed by" means the question is answered by that decision.

| Q / G | Decision | Status |
|---|---|---|
| G1, Q01, Q02 | Separate route `/prototype/root-cause`, reached by URL only (no link from the header or the prototype). The existing prototype screen does not change. | Decided |
| G3, Q37, Q54 | "Critical point" tag sits in the group header, visible when closed, and stays after a decision. Critical point is not severity. | Decided |
| Q41 | Closed by G3: every alert row has its severity tag, Critical point is not severity. | Decided |
| Q24 | Severity tag on each alert row. | Decided |
| G4, Q40 | No evidence on this screen and no alert details from rows. Tick text: "I reviewed the alerts in this group". SOC-06 stays open. | Decided |
| G5, Q38 | "Synthetic, not expert-validated." tag in the group header in the cause lens. | Decided |
| Q39 | In the severity lens each group header shows a "Recorded response" tag, same label as the prototype. Not shown on "No recorded response" (that group has no recorded response; the tag would contradict its label). | Decided |
| G6 | No alerts without a recorded response in the data. No change. **Q14 stays Open, owner Security reviewer.** | Decided |
| G7, Q47 | After Apply the record says "Recorded. No action was run." | Decided |
| Q55 | First record field is "Recorded action". | Decided |
| G9, Q26, Q28, Q29, Q31, Q32 | Each lens keeps its own open group. Initial lens is By cause. The cause lens opens the Critical point group, the severity lens opens Critical. Drafts (action and tick) are kept per group across close and lens switch. | Decided |
| G10, Q51 | Decisions live in memory, lost on reload, same as the prototype. | Decided |
| Fix 1, Q48 | The form shows only while the group has no decision. The decision record replaces it. No second Apply. | Decided |
| Fix 2, Q35 | "No cause assigned" shows its alerts with the same alert list as the severity lens. | Decided |
| Q03 | All 15 alerts. | Decided |
| Q04 | No decisions carried over from the prototype. | Decided |
| Q33 | Alerts sorted as in the prototype list (severity rank, then time ascending). | Decided |
| Q34, Q50 | "Decided" tag in the group header in the **cause lens only**. A severity group is not a decision unit, so there is no decision mark in the severity lens. | Decided |
| Q44 | The Dropdown starts empty. | Decided |
| Q52 | The group stays open after Apply. | Decided |
| Q53 | Group order does not change after a decision. | Decided |
| Q58 | Broken or missing JSON: one error for the whole screen. | Decided |
| Q43 | The tick resets when the action changes. | Decided, needs SOC input |
| Q46 | One action per group. | Decided, needs SOC input |
| Q45 | No reject. The analyst just does not apply. | Decided, needs SOC input |
| Q15 | `weak_fit_alerts` is not shown. | Decided, needs SOC input |

Still open from the dry run, not touched here: Q06 to Q14 (data rules, Engineering; Q10 and Q14 Security reviewer), Q16, Q20, Q27, Q36, Q42 (Security reviewer, SOC-06), Q49, Q56, Q62, Q67, Q69 to Q74.

## Common rules, skill v2

Not answered in this contract. They go to the common rules in skill v2: Q05, Q17, Q18, Q19, Q21, Q22, Q23, Q25, Q30, Q57, Q59, Q60, Q61, Q63, Q64, Q65, Q66, Q68.

Skill gap: the `ux-rules` skill has no step for writing a contract, so none of the above was logged in a dev log. They are listed here instead.
