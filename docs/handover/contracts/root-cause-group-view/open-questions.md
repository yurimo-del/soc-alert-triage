# Open questions: root cause clusters

Contract v0.3.1. Draft, AI-assisted, pending security expert review. The v0.2 list is in the git history of this file. Its data questions about `demo-root-cause.json` are closed, because v0.3 does not use that file.

## For the security admin, SOC expert or SOC analyst
They do not block the build. The build does what the third column says.

| # | Question | For now | Owner |
|---|---|---|---|
| 1 | What really happens after Apply? | A record only. "No action was run." | SOC expert |
| 2 | By which rule does a cluster get its risk? | Risk comes from the data. It may differ from the most severe alert inside (see Slow data leak) | Security admin |
| 3 | After a cluster is decided, can one alert get a different decision? | No. Undo the cluster first (D10) | SOC expert |
| 4 | Does an own decision really stay when the group is decided? | Yes (D10) | SOC expert |
| 5 | One decision for a cluster with mixed severity: is one tick enough? | Yes | SOC expert |
| 6 | Which actions fit which root cause? | The same three placeholders everywhere | SOC expert |
| 7 | Does Reject need a reason too? | No | SOC analyst |
| 8 | Who may decide a whole cluster? Is Undo always allowed? | Everyone, always | Security admin |
| 9 | Can a cause path have branches? | No, one line | SOC expert |
| 10 | How should alerts outside clusters be grouped: by rule, asset or time? | One list, sorted by severity | SOC analyst |

## For the design lead
"Proposed" does not block the build: build what the third column says.

| # | Question | For now | Status |
|---|---|---|---|
| 11 | Small windows and phones | Desktop only, as in the HANDOVER | Decided for v0 |
| 12 | Long cluster names and long custom actions | Wrap, do not cut | Proposed |
| 13 | Everything is decided, also outside clusters | "All clusters are decided." and no button | Proposed |
| 14 | Search from inside a cluster: where does Back go? | To the screen before the first cluster | Proposed |
| 15 | Message after Apply: success or info? | `success` | Proposed |
| 16 | Button of one alert inside a cluster view | `tertiary`, so there is one main action | Proposed |
| 17 | Risk tags use the same colors as severity tags? | Yes, always with the word "risk" | Decided, 24 Dec |
| 18 | The demo alerts have no AI response. May they still be decided? | Yes, on this screen only | Decided, 24 Dec |
| 19 | Undo in the Phase A screen | Agreed, but not part of this build | Decided |
| 22 | One scroll for the page, or one per panel? | One scroll area under the header (F9) | Decided, 24 Dec |

## For engineering

| # | Question | For now |
|---|---|---|
| 20 | 5,000 alerts in one JSON file | Load on the server as the prototype does. How to pass it to the page is your choice, log it |
| 21 | Broken references in the data | The file is invalid: one error for the whole screen |
