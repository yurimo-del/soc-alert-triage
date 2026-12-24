# Catalog: root cause clusters

Contract v0.3.1. Draft, AI-assisted, pending security expert review.

All components are in `@carbon/react` ^1.120.0 (exports checked). Look, tokens, type and spacing: `docs/HANDOVER.md` sections 3 to 6. **[H]** = the HANDOVER has this pattern. **[new]** = first use, chosen here.

| UI element | Carbon component | Notes |
|---|---|---|
| Frame | `Theme`, `Header`, `HeaderName` | Theme white, full width, no site header [H] |
| Label synthetic data | `Tag` cool-gray | "Synthetic, not expert-validated." [H, ADR-11] |
| Cluster search | `ComboBox` | Shows results from 2 letters. Clears after a choice [new] |
| Three tiles | `SelectableTile` | One lit at a time. `disabled` when 0 and not lit. No other control inside [new] |
| Tabs | `Tabs`, `TabList`, `Tab` | Clusters by count, Clusters by risk, Alerts [H] |
| Filter pills | `OperationalTag`, selected: `DismissibleTag` high-contrast | Text "Critical (12)". The accessible name has the noun: "Critical, 12 clusters" [H] |
| Show all, Refresh list, Undo in a row, Show more, Clear selection | `Button` ghost sm | [H] |
| Risk card | `Tile`, `ProgressBar`, `Link`, `Button` tertiary | `ProgressBar` shows covered alerts of all alerts in the group. Needs a text value next to it [new] |
| Lists of clusters and alerts | `ContainedList`, `ContainedListItem` | Row layout as in Phase A [H]. The bar in a cluster row: `ProgressBar` small [new] |
| Navigator | `ContainedList` on-page | Selected item as the selected row in the HANDOVER. Separate items, no line between them [H] |
| Breadcrumbs | `Breadcrumb`, `BreadcrumbItem` | [new] |
| Cause path / By severity | `ContentSwitcher`, `Switch` | [new] |
| Cause path | `ContainedList` | The only place with a line between items [new] |
| Alerts by severity | `Accordion`, `AccordionItem` | [H] |
| Alert details | The Phase A panel, copied from `app/builds/phase-a/` | Same sections and order [H], with "View more" and the linked alerts popup. One change: without an AI response Phase A shows only an error, here each section shows its own line (A4) |
| Severity and risk tags | `Tag` | Severity: `SEVERITY_TAG` [H]. Risk uses the same four types, always with the word "risk": "Cluster risk: High" (question 17) |
| Big numbers in tiles and risk cards | text, `heading-03` | [new] |
| Decision form | `FormGroup`, `Dropdown`, `TextInput`, `Checkbox`, `Stack` | [H]. Custom action and Why: two `TextInput` |
| Group button | `Button` | Listed action and Custom action: `primary`. Reject: `danger` |
| Alert button inside a cluster | `Button` | Accept and Modify: `tertiary`, Reject: `danger--tertiary`, so the group button stays the one main action |
| Alert button in the Alerts tab | `Button` | Kinds from HANDOVER 2 |
| Result tag | `Tag` sm | ✓ `green`, ✗ `warm-gray`, always mark and word [H] |
| Decision record | `Tile` | [H] |
| Message after Apply | `ActionableNotification` inline, `lowContrast` | Undo is the action. **Set `role="status"`.** The default role `alertdialog` keeps Tab inside the message and takes the focus back again and again. Move the focus to Undo once, after Apply. "Go to High risk" is a second button in the text area. It sits under the tabs and sticks to the top of the scroll area [new] |
| One line why (E1) | `InlineNotification` info, `lowContrast` | [new] |
| Loading | `SkeletonText` | [new] |
| Error | `InlineNotification` error | [H] |

Not used: charts, circles, graph or tree components, `Modal`, icons.
