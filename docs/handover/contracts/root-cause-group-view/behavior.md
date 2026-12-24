# Behavior: root cause clusters

Contract v0.3.1, 24 Dec 2026. Draft, AI-assisted, pending security expert review.

This is the main file of the contract. It says what happens after each click. The clickable lo-fi shows the same behavior: `/lofi/root-cause-clusters.html` (file `public/lofi/root-cause-clusters.html`).

**Which source wins:** this file, then `screen.json`, then `ux-rules.md`, then `docs/HANDOVER.md`, then the lo-fi. What to build first and what counts as done: `docs/handover/BRIEF-root-cause.md`. The lo-fi shows behavior, not look. The look comes from Carbon and the HANDOVER. If two sources disagree, log it.

## 1. Words

| Word | Meaning |
|---|---|
| Cluster | A group of alerts with one root cause |
| Risk | Of a cluster. Set by the security admin. Comes from the data, the UI never computes it |
| Severity | Of one alert. Comes from the data |
| Outside clusters | Alerts with no shared root cause (`cluster_id: null`) |
| Decided cluster | It has a group decision, or every alert in it has its own decision |
| Own decision | A decision on one alert, made in its details panel |
| Covered alerts | All alerts of decided clusters. Own decisions in open clusters do not count here |
| Open work | Clusters that are not decided, alerts that are not decided |
| Tile filter | To decide, Decided or Outside clusters |
| Leaving row | A row that no longer matches the filter but still stands in the list |

## 2. First screen

| ID | Rule |
|---|---|
| F1 | The screen opens on the tab Clusters by risk, with no filter. |
| F2 | From top to bottom: title "Alerts · 5,000", label "Synthetic, not expert-validated.", cluster search, one sentence that explains a cluster, three tiles, three tabs, content. |
| F3 | The sentence: "A cluster is a group of alerts with one root cause. 5,000 alerts = 3,500 in 218 clusters + 1,500 outside clusters." These are totals. They do not change after decisions. |
| F4 | Tile To decide: "N clusters", "N alerts inside". Tile Decided: the same. Tile Outside clusters: "N alerts", "to decide", and after the first decision "to decide, N decided". |
| F5 | "Alerts inside" counts all alerts of the clusters, also those with an own decision. |
| F6 | By risk: always 4 cards in one row, Critical, High, Medium, Low. Each card: "N clusters", "N alerts inside", "N of N decided", a bar, the 3 biggest clusters, and "Open Critical". After the first decision: "2 of 12 decided · 170 alerts covered". The bar shows covered alerts of all alerts in the group. |
| F7 | By count: the 6 biggest clusters as rows, then one line "212 other clusters", "smaller, 2,120 alerts inside", "Open list". |
| F8 | Clusters are sorted by number of alerts, then by name. Alerts are sorted by severity, then by id. |
| F9 | Scroll: the header stays in place, everything under it is one scroll area. Only the steps of a cluster and the rows of the Alerts tab scroll in their own box. |
| F10 | "Show all" is visible only while a filter is on. By count and By risk: above the tiles. Alerts tab: in the row of severity pills. |

## 3. Tiles, tabs and filters

| ID | I click | Result |
|---|---|---|
| T1 | To decide or Decided | The screen shows only these clusters. An open risk group stays open with the new scope. An open cluster in By risk closes to its group list. An open cluster in By count stays open if it matches. If not, it closes, with one line: "Bulk download does not match these filters." From the Alerts tab: the last cluster tab I used opens, By risk if there was none. Risk pills are cleared. The tile is lit. |
| T2 | Outside clusters | The Alerts tab opens with alerts outside clusters. The tile is lit. |
| T3 | The lit tile again | The exact screen from before the first tile click comes back: tab, pills, open group, open cluster, scroll. Numbers are fresh. |
| T4 | Another tile while one is lit | The new tile is lit. T3 still returns to the screen before the first tile. |
| T5 | Tab By count or By risk | To decide and Decided stay on. Pills are cleared, an open group closes. A second click on the tile now only clears it. |
| T6 | Tab Alerts, or from Alerts to a cluster tab | All filters are cleared. |
| T7 | A risk pill (By count) or a severity pill (Alerts) | Adds or removes it. Several pills can be on. The tile stays a filter, but it is lit only when no pill is on. |
| T8 | Show all | Clears the tile and the pills, closes an open group, stays on the same tab. |
| T9 | A tile or a pill with 0 | Nothing. It is disabled, but one that is on can always be switched off. |

Counts in pills show open work: "Critical (11)". While Decided is on, risk pills count decided clusters. By risk has no pills, the four cards do this job.

If a filter leaves nothing in the open group, the group closes, the filter stays, and one line says why: "No High risk clusters with these filters."

## 4. Groups and lists

| ID | I click | Result |
|---|---|---|
| L1 | Open Critical on a card | The cards become a navigator on the left: 4 items with the same numbers. On the right: the list of clusters in this group. |
| L2 | Another item in the navigator | That group opens. |
| L3 | Clear selection, or the first breadcrumb | Back to the overview of this tab. The tile filter stays. |
| L4 | Open list (Other clusters) | The list of all other clusters. Sort: Most alerts or Highest risk. The navigator shows the 6 biggest clusters and Other clusters. |
| L5 | Show more | 10 more rows. A list starts with 8 rows, Alerts with 15 and grows by 15. |
| L6 | Refresh list | Leaving rows go away, the list is built again. If nothing is left, see E1 and E7. |

- List title: object, scope, numbers: "Critical risk · To decide · 11 clusters, 190 alerts · 1 no longer matches".
- Under the title: why these rows are here.
- Row: name, one sentence about the cause, number of alerts with a bar, "Cluster risk: High", "Open cluster". With own decisions inside: "120 alerts · 1 decided".
- **Leaving rows.** A list does not jump after a decision or an Undo. The row stays, is not counted, and says "No longer in To decide" or "Not decided any more", with Refresh list. It leaves on Refresh list or when I open another tab, group or filter. If I open a cluster and come Back, the row is still there. The same on both overviews: a decided cluster keeps its place among the 6 biggest or on its risk card, with Refresh list next to it.

## 5. Alerts tab and inside a cluster

### Alerts tab
This is the Phase A screen, reused (`app/builds/phase-a/`). The lo-fi shows only a simple placeholder of it. Look, sections, "View more" and the linked alerts popup come from Phase A. The table says what is different.

| ID | Rule |
|---|---|
| A1 | List on the left, alert details on the right. The first alert is selected, so the details are never empty. |
| A2 | The details also show the cluster as a link, or "Outside clusters". |
| A3 | A click on the cluster link opens the cluster on the same tab, over the full width, with no navigator. The back link says "Back to alerts". Search from the Alerts tab does the same. |
| A4 | The details panel is the Phase A panel, here and inside a cluster: same sections, same order. A section with no data shows one line, not an error for the whole panel: see `demoGaps` in `screen.json`. "View more" and "View all" show only when there is something to open. |
| A5 | No tabs Needs review and Done here. Decided alerts stay in the list with their result tag. The filter pills work as in T7. |

### Inside a cluster

| ID | I click | Result |
|---|---|---|
| C1 | A cluster link anywhere | The cluster opens with Start selected and Cause path on. The navigator stays (By count and By risk only, see A3). |
| C2 | "48 steps between" | The steps open or close. A cluster with 5 alerts or less shows all steps. |
| C3 | Next or Previous | Selects the next alert in the order on screen, and opens folded steps or a folded severity group. At the end the button is disabled. Text between: "1 of 50". |
| C4 | By severity | Alerts in groups Critical, High, Medium, Low, empty groups are hidden. The first alert is selected and its group is open. |
| C5 | An alert | The details panel shows it. |
| C6 | "← Back to ..." | The exact screen I came from: tab, filters, list length, scroll. The link names it: "Back to Critical risk". |
| C7 | A breadcrumb | Opens that level: the group, or the overview of the tab. The tile filter stays. Breadcrumbs show where the cluster belongs, not where I came from. |

Header: name, number of alerts, the cause sentence, "Cluster risk: Critical, set by the security admin.", severity of the alerts inside.

## 6. Decisions

### One alert
Form of HANDOVER 1 and 2: Action (Accept, Reject, Modify), tick "I reviewed the evidence", a button named after the action. Changing the action clears the tick, not the texts. There is no Done tab here, so no text says that the alert moves to Done.

| ID | Rule |
|---|---|
| D1 | Modify opens two required fields: Custom action and Why. |
| D2 | After the click the form is replaced by the result tag ("✓ Accepted", "✗ Rejected", "✓ Modified"), "No action was run." and Undo. For Modify also both texts. The alert stays selected, nothing moves. |
| D3 | When the last open alert of a cluster gets its own decision, the cluster becomes Decided, shown as "✓ Alert by alert". A message says "Cluster decided alert by alert", with "Undo last alert". Focus goes to Undo in the details panel, not to the message. Undo of any of these alerts opens the cluster again. |

### A cluster

| ID | Rule |
|---|---|
| D4 | Action list: the demo actions, then Reject, then Custom action. It starts empty. |
| D5 | Custom action opens two required fields: Custom action (up to 80 characters) and Why (up to 200). Spaces do not count. |
| D6 | The button is off until an action is chosen, the tick "I reviewed the alerts" is on, and required fields are filled. Changing the action clears the tick, not the texts. |
| D7 | Button: "Apply to group". With Reject: "Reject for group", kind danger. |
| D8 | Under the form, before the click: "Will change 49 alerts. 1 already decided, it stays as is. You can undo it." With Reject it starts with "No action is approved." |
| D9 | After the click I return to the screen I came from (C6), and a message shows "Applied to 49 alerts", the cluster, the action, "1 alert kept its own decision", Undo and Close. |
| D10 | Alerts with an own decision keep it. While the cluster is decided, this own decision cannot be undone: "To change it, undo the cluster decision first." |
| D11 | All other alerts of the cluster show "✓ Decided with the cluster" or "✗ Rejected with the cluster" everywhere. |
| D12 | A decided cluster opens with a record in place of the form: result, for a custom action both texts, "Applied to 49 alerts. No action was run.", Undo. |
| D13 | Undo in the message, in the list row or in the record does the same. The cluster goes back to its place in the lists, own decisions stay, the form is empty. A cluster decided alert by alert has no cluster Undo: "To reopen, undo one alert inside." |

### Drafts and storage
A draft (action, texts, tick) is kept per alert and per cluster while I move around. Everything lives in memory and is lost on reload, as in the prototype.

### The message after Apply
It sits under the tabs, stays visible while I scroll, and closes with Close, Undo or my next move: tile, tab, pill, group, cluster, alert in the Alerts tab. Sort, Show more and Refresh list do not close it. Only the last decision has a message.

## 7. How Decided looks
- White background, no fill. The name is quieter than an open one. One small tag with the result.
- On a risk card there is no tag, only text: "120 alerts · ✓ Isolate the workstation".
- A mark and a word always stand together. Color is never the only signal.

## 8. End of work and empty states

| ID | When | What I see |
|---|---|---|
| E1 | A filter has nothing left anywhere and I refresh or leave the list | The filter is cleared, all clusters come back, with one line: "Nothing left in High risk, Decided. Showing all clusters." or "No decided clusters left. Showing all clusters." |
| E2 | The last open cluster of a risk group is decided | "All Critical risk clusters are decided." and "Go to High risk", the next group with open work. After Low it starts again from Critical. Go to keeps To decide on, and clears Decided. |
| E3 | The last open cluster is decided | "All clusters are decided." and "Go to alerts outside clusters", if some are open. |
| E4 | A risk group has 0 in the current filter | The card keeps its place, dashed border, cannot be opened. |
| E5 | Data is loading | `SkeletonText` in the content area. |
| E6 | The data file is missing or invalid | One error for the whole screen, see `screen.json`. Never invent data. |
| E7 | Only the open group has nothing left after Refresh list, other groups still match | The group closes, the filter stays, one line: "Nothing left in Critical risk for Decided." |

## 9. Search
Type a part of a cluster name, 2 letters or more. Up to 6 results, by risk and then by size, each with "Critical risk · 24 alerts". Enter opens the first one. Search ignores filters while the cluster is open. Back brings the filters and the screen back.

## 10. Keyboard and focus
Everything works with Tab, Enter and Space.

| After | Focus goes to |
|---|---|
| Opening a group or a cluster | Its title |
| Apply | Undo in the message |
| Back, Undo, Close | The row I worked with, or the title if the row is gone |
| Deciding one alert | Undo of this alert |
| Next on the last alert | Previous |
| Show more | Stays on Show more. If it is gone, the first new row |
| Refresh list | The title |

## 11. Acceptance: walk these paths

1. By risk, open Phishing → ransomware from the card, Next, Back to risk cards.
2. Open Critical, open the first cluster, choose an action, tick, Apply. I am back in the same list, the row has a tag, the numbers changed in the tile, navigator and title. Undo in the message: everything is as before.
3. To decide on, High, decide the first cluster: the row stays, "1 no longer matches". Refresh list: it is gone. Undo in the message: it is back in its place.
4. By count, pill High, Outside clusters on and off: By count with High is back.
5. Decide one alert in a cluster, then the group: "Applied to 49 alerts", the alert keeps its own result and is locked.
6. Decide both alerts of USB copy · vpn-040 one by one: "Alert by alert". Undo one: the cluster is open.
7. Custom action without Why: the button is off. With both: the record shows both texts.
8. Reject for group: red button, "✗ Rejected" on the card, in the list and in the record.
9. Decide all 12 Critical clusters: "All Critical risk clusters are decided", Go to High risk.
10. Decided on, undo the only decided cluster inside it, then Clear selection: all clusters are back, with one line why.
11. From By count with pill Low, search "Phishing", open, Back: By count with Low is back.
12. Path 2 again with the keyboard only.
13. Alerts tab, open a cluster from the details of an alert: full width, no navigator, "Back to alerts" returns to the same alert.
14. Decide one Critical and one High cluster. Tile Decided, open Critical, Undo in the row, Refresh list: the group closes, "Nothing left in Critical risk for Decided.", the tile is still lit.

## 12. Where this screen differs from the HANDOVER
Here this contract wins. Everything else in `docs/HANDOVER.md` stays valid.

| Topic | HANDOVER | This screen |
|---|---|---|
| Scroll | Each panel scrolls, the page does not | One scroll area under the header (F9) |
| First view of a list | Nothing selected, empty panel | The first alert is selected (A1) |
| Alert without an AI response | Cannot be decided | Can be decided, on this screen only (question 18) |
| Needs review and Done tabs | Two tabs over the list | No such tabs, decided alerts stay in the list (A5) |
| Alert form | Modify has one field | Modify has two: Custom action and Why (D1) |
