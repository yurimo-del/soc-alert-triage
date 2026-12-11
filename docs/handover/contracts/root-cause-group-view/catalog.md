# Catalog: root cause group view

Draft v0.2, AI-assisted, pending security expert review.

Components this screen uses. All exist in `@carbon/react` ^1.120.0 (checked against `node_modules`). Rules marked **[HANDOVER §x]** come from `docs/HANDOVER.md`. Rules marked **[new]** are written here because HANDOVER has none.

In `screen.json`, `text` and `label` mean the component children (the visible text).

| Component | Use it for | Rule: when to use | Required states |
|---|---|---|---|
| `Theme` | Wrapper | `theme="white"`, whole screen inside it [HANDOVER §1, §4] | none |
| `Header`, `HeaderName` | App header | `prefix="SOC"`, no nav, no actions [HANDOVER §1, §3]. The screen is at `/prototype/root-cause`, reached by URL only | none |
| `ContentSwitcher`, `Switch` | The two lenses | Two switches, "By cause" and "By severity". By cause is selected on first open. Only the grouping changes, the group list stays. Needs an `aria-label`. **[new]** | selected, unselected, focus |
| `Accordion`, `AccordionItem` | One row per group | `align="start" size="sm"`, controlled `open` so one group is open at a time. Each lens keeps its own open group: By cause opens the Critical point group, By severity opens Critical. Title is "<label> · N alerts" ("1 alert" when N = 1, as the toolbar count in HANDOVER §8.6). Group order does not change after a decision. A group stays open after Apply. [HANDOVER §1 "Accordion", §2 "One primary action"] | closed, open |
| `Tag` (group header) | "Critical point", "Synthetic, not expert-validated.", "Decided", "Recorded response" | Visible when the group is closed. "Critical point" is `cyan` with the word, cause lens only. It is not a severity **[new]**. "Synthetic, not expert-validated." is `cool-gray`, cause lens, every group. "Decided" shows in the cause lens only, once the group has a decision. A severity group is not a decision unit, so the severity lens has no decision mark. "Recorded response" shows on each severity group header except "No recorded response", same label as the prototype. Never colour alone [HANDOVER §6]. | shown, hidden |
| `Tag` (alert row) | Severity of an alert | Every alert row in every list has its severity tag, following `SEVERITY_TAG` [HANDOVER §1]. No tag when the alert has no recorded severity. | shown, hidden |
| `ContainedList`, `ContainedListItem` | Alerts of a severity group or of "No cause assigned", and the cause path | `kind="on-page"`, `aria-label` [HANDOVER §1]. Alert list, used by the severity lens and by "No cause assigned" in the cause lens: one row per alert with id, title, time `MM-DD HH:mm` [HANDOVER §8.3], severity tag, no actions. Sorted as the prototype list: severity rank, then time ascending. Cause path: same list, items in `cause_path` order, each with a step number, a severity tag and a "led to" line on every item except the last. A chain only, not a tree or graph. **[new]** | non-empty, empty ("No alerts in this view.") |
| `FormGroup`, `Dropdown`, `Checkbox`, `Stack` | Action form on a cause group | The form of HANDOVER §1 "Action form" and §2, shown only while the group has no decision: `legendText="Your decision"`, `Dropdown` titled "Action" with the group's possible actions (starts empty), `Checkbox` "I reviewed the alerts in this group", `Stack gap={5}`. HANDOVER §2 says "I reviewed the evidence"; no evidence is shown on this screen and SOC-06 stays open. The tick resets when the action changes. One action per group. No reject. | nothing chosen, chosen, ticked |
| `Button` | "Apply to group" | The only primary action in the view. Disabled until an action is chosen and the box is ticked [HANDOVER §2]. Every other button is `ghost` or `secondary`. | disabled, enabled, focus |
| `Tile` | Decision record, empty state | The decision record replaces the form after Apply and is never shown together with it [HANDOVER §1, §8.4]. Fields: "Recorded action", "I reviewed the alerts in this group: Yes", "Decided" time, and the line "Recorded. No action was run." Empty state is centred text [HANDOVER §7]. | shown, hidden |
| `SkeletonText` | Loading | Shown while group data loads. HANDOVER has no loading rule. **[new]** | shown, hidden |
| `InlineNotification` | Error | `kind="error" lowContrast hideCloseButton`, reason or "unknown reason" [HANDOVER §1, §7]. One error for the whole screen: it replaces the switcher and the accordion in both lenses. | shown, hidden |

Not used: `Modal`, `ComposedModal`, `ProgressIndicator`, charts, any graph or tree component, icons [HANDOVER §1, "Icons"].
