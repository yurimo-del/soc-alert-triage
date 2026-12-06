# Catalog: root cause group view

Draft v0, AI-assisted, pending security expert review.

Components this screen uses. All exist in `@carbon/react` ^1.120.0 (checked against `node_modules`). Rules marked **[HANDOVER §x]** come from `docs/HANDOVER.md`. Rules marked **[new]** are written here because HANDOVER has none.

In `screen.json`, `text` and `label` mean the component children (the visible text).

| Component | Use it for | Rule: when to use | Required states |
|---|---|---|---|
| `Theme` | Wrapper | `theme="white"`, whole screen inside it [HANDOVER §1, §4] | none |
| `Header`, `HeaderName` | App header | `prefix="SOC"`, no nav, no actions [HANDOVER §1, §3] | none |
| `ContentSwitcher`, `Switch` | The two lenses | Two switches, "By cause" and "By severity". Only the grouping changes, the group list stays. Needs an `aria-label`. **[new]** | selected, unselected, focus |
| `Accordion`, `AccordionItem` | One row per group | `align="start" size="sm"`, controlled `open` so one group is open at a time. Title is "<label> · N alerts" ("1 alert" when N = 1, as the toolbar count in HANDOVER §8.6). The critical group is first and open by default. [HANDOVER §1 "Accordion", §2 "One primary action"] | closed, open |
| `Tag` | "Critical point", "Synthetic, not expert-validated." | "Critical point" is `cyan` with the word: a type HANDOVER §1 uses for neither severity nor status **[new]**. The synthetic label is `cool-gray`. Never colour alone [HANDOVER §6]. Severity tags follow `SEVERITY_TAG` [HANDOVER §1]. | shown, hidden |
| `ContainedList`, `ContainedListItem` | Alerts of a severity group, and the cause path | `kind="on-page"`, `aria-label` [HANDOVER §1]. Severity lens: one row per alert with id, title, time `MM-DD HH:mm` [HANDOVER §8.3], no actions. Cause path: same list, items in `cause_path` order, each with a step number and a "led to" line on every item except the last. A chain only, not a tree or graph. **[new]** | non-empty, empty ("No alerts in this view.") |
| `FormGroup`, `Dropdown`, `Checkbox`, `Stack` | Action form on a cause group | The same form as HANDOVER §1 "Action form" and §2: `legendText="Your decision"`, `Dropdown` titled "Action" with the group's possible actions, `Checkbox` "I reviewed the evidence", `Stack gap={5}` | nothing chosen, chosen, ticked |
| `Button` | "Apply to group" | The only primary action in the view. Disabled until an action is chosen and the box is ticked [HANDOVER §2]. Every other button is `ghost` or `secondary`. | disabled, enabled, focus |
| `Tile` | Decision record, empty state | Decision record replaces the form after Apply [HANDOVER §1, §8.4]. Empty state is centred text [HANDOVER §7]. | shown, hidden |
| `SkeletonText` | Loading | Shown while group data loads. HANDOVER has no loading rule. **[new]** | shown, hidden |
| `InlineNotification` | Error | `kind="error" lowContrast hideCloseButton`, reason or "unknown reason" [HANDOVER §1, §7] | shown, hidden |

Not used: `Modal`, `ComposedModal`, `ProgressIndicator`, charts, any graph or tree component, icons [HANDOVER §1, "Icons"].
