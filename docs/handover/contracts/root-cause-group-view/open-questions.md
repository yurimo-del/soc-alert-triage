# Open questions: root cause group view

Draft v0, AI-assisted, pending security expert review.

What the rules could not decide. Items 1 to 5 change what a user decides or sees about risk, so they are not guessed in the build; show the action form as a demo only.

| # | Question | Looked in | What the contract does for now | Owner | Status |
|---|---|---|---|---|---|
| 1 | What does "Apply to group" do to the member alerts? | HANDOVER §2, §8.5 (per alert only) | Member alerts stay as they are. The decision is recorded on the group only. | Security reviewer | Open |
| 2 | Who may apply a group action? | HANDOVER (no roles) | Not decided. No analyst name is shown, as in §8.4. | Security reviewer | Open |
| 3 | Can a group decision be undone? | HANDOVER §8.4 (`[MISSING]` for alerts too) | No undo, same as an alert decision. | Security reviewer | Open |
| 4 | What does "led to" mean, and who confirms it? | none | Shown as written in synthetic data, with the label "Synthetic, not expert-validated." No claim of proven causality. | Security reviewer | Open |
| 5 | May users edit grouping rules? | none | No. Grouping is read from `data/demo-root-cause.json`. | Security reviewer | Open |
| 6 | Button label on a group: HANDOVER §2 says to name the action, the brief says "Apply to group". | HANDOVER §2 | Keep "Apply to group". It continues "Apply" from the prototype (the label shown while nothing is chosen, §2). | Design lead | Decided |
| 7 | Kind of the group button. HANDOVER maps kind to Accept, Modify and Reject only. | HANDOVER §2 | `primary`. | Design lead | Decided |
| 8 | How is the critical point marked (colour, word, position)? | HANDOVER §6 (tag colours only) | The critical group is first and open by default. Its `Tag` has the word "Critical point" and type `cyan`, which is not a severity or status colour in HANDOVER §1. | Design lead | Decided |
| 9 | Alerts with no cause: where do they show in the "By cause" lens? | none | One group "No cause assigned", built from `alert_cause: null`. | Design lead | Decided |
| 10 | Loading state and page-level error. | HANDOVER §7 (`[MISSING]`) | `SkeletonText` and `InlineNotification`. | Design lead | Decided |
| 11 | Cause path component: `ProgressIndicator` or something else? | HANDOVER §1 (no chain pattern) | Ordered `ContainedList`, same component as the severity lens, with a "led to" line between items. | Design lead | Decided |
| 12 | How is a synthetic source labelled for group data? | HANDOVER §7 (recorded responses only) | "Synthetic, not expert-validated." next to the path and the actions. | Design lead | Decided |
| 13 | Action control on a group: the brief for this fix says "not Dropdown", but HANDOVER §1 ("Action form") and §2 use `Dropdown` titled "Action". | HANDOVER §1, §2 | Dropdown titled Action, same as HANDOVER section 1 and 2. Decided. | Design lead | Decided |

Skill gap: the `ux-rules` skill has no step for writing a contract, so none of the above was logged in a dev log. They are listed here instead.
