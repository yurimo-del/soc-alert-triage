# UX rules: root cause clusters

Part of contract v0.3. Clicks and exact texts are in `behavior.md`, which wins if the two disagree.

23 Dec 2026, version 5. Rules marked **assumption** are not confirmed yet. Security content is not expert-validated.

## Numbers and words
1. A number always says what it counts: "12 clusters", "420 alerts". One exception: a filter pill shows only the number, "Critical (12)". The caption before the pills ("By risk", "By severity") and the screen title say what is counted. When the noun is already in the same line, a short form is fine: "12 clusters · 1 decided".
2. Risk belongs to the cluster and is set by the security admin. Severity belongs to one alert. The words never mix.
3. Every cluster has one plain sentence: what happened.
4. Singular and plural are right: "1 alert", "2 alerts".
5. Synthetic data is labelled on screen. A value that is not from the source says where it comes from.

## First screen and dashboard
6. Answer first: counts and groups. Details come after a click.
7. The dashboard is one row of three big tiles: To decide, Decided, Outside clusters. A tile shows its name, its number and one short line. It does not open and has nothing else to click inside.
8. A click on a tile filters the screen. A second click brings back the exact screen I had before it: tab, filters, open group or cluster. To decide and Decided stay on when I switch between By count and By risk. Then, or after I change a filter pill, the second click only clears the tile.
9. No duplicates: one job has one control. The split by risk or severity lives below the tiles, in the filter pills and the risk cards, never in the tiles too.
10. Filter pills look and work the same on every tab.
11. By risk always shows 4 groups in one row. They keep their places. A group with 0 stays, with a dashed border.
12. By count shows the 6 biggest clusters. The rest sit behind "Other clusters".
13. Each risk group shows its progress: decided of all, and how many alerts that covers.

## Filters and lists
14. Filters show live counts of open work, so a pill can say (40) while the list has 41 rows with 1 decided. While Decided is on, they count decided work. A 0 value is greyed out and does nothing.
15. A tile is lit only while the filters match it exactly. Opening a risk group or a cluster does not change that. Clicking another tile clears the other filters first. Show all clears all filters.
16. Never an empty screen. First the last row stays (rule 20). If nothing at all is left, or I leave the empty list, go back to all clusters and say why.
17. Every panel names itself: object, scope, numbers.
18. Every list says why its rows are here.
19. At volume: a short list, then "Show more". Never an endless list. Inside a cluster, the steps scroll in their own box.
20. A row that no longer matches the filter stays, counted apart, until I click Refresh list or change the view.
21. Numbers agree in tiles, filter pills, cards, navigator, headers and lists.
22. Search ignores the filters. Back brings them back. Breadcrumbs open the group without filters.

## Navigation
23. An open group turns the overview into a navigator on the left. Its items are separate, with no line between them.
24. Breadcrumbs on every level show where the cluster belongs. "Back to ..." shows where I came from. Clear selection stands at the top of the navigator.
25. Back returns to the exact screen: same filters, same place in the list.
26. What opens a level looks like a link or a button.

## Inside a cluster
27. A cluster opens with Start selected, so the details panel is never empty.
28. Long chains are folded: start and end are visible, the steps between open on click or with Next. In v0 the chain has no branches. (**assumption**)
29. A switch: Cause path / By severity. Previous and Next follow the order on screen.
30. A line between items appears only on the cause path, because only there the order means something.
31. The alert details panel is the same everywhere, reused from Phase A.

## Decisions
32. The AI only suggests. A person chooses the action, ticks the review and clicks.
33. Apply is off until an action is chosen and the review is ticked. Changing the action clears the tick.
34. For one alert, the button is named after the action. For a cluster, it is "Apply to group", because group actions have long names. Reject is in both lists, and its button is always red: "Reject" and "Reject for group".
35. For a cluster. Before Apply: how many alerts will change. After Apply: a message with Undo, visible without scrolling. It closes with the next move: another filter, tab, group, cluster or alert. For one alert, the tag and Undo in the panel are enough.
36. Undo stands where the decision was made and in the list row of the cluster, also in the Phase A screen. Undo puts the cluster back in its place. Two exceptions: rule 39, and a cluster decided alert by alert, where I undo one alert inside.
37. After Apply I go back to where I came from.
38. Decided work is quiet. No fill. The name is quieter than an open one, and one small tag shows the result: "✓ Isolate the workstation", "✗ Rejected". On a risk card it is only text next to the number of alerts. The same in every view. A mark and a word always stand together, color is never the only signal.
39. An alert with its own decision keeps it when a group decision is applied. After that it is locked until the group decision is undone. (**assumption**, SOC expert to check)
40. If every alert in a cluster is decided one by one, the cluster becomes "Decided alert by alert". Undo of one alert reopens it.
41. When the last cluster of a risk group is decided: say so and offer the next group that has open work. When all clusters are decided, offer the alerts outside clusters.
42. Drafts are kept while I move between alerts and clusters. After Undo the form starts empty.
43. The record says what was decided, and that no action was run.
49. I can always choose a different action. For a cluster: "Custom action", the last option in the list. For one alert: Modify. Two fields open: "Custom action" and "Why". Both are required, spaces do not count. The record shows both texts. The tag of a cluster shows my action, the tag of one alert shows "Modified". The texts stay in the draft when I switch to another option and back.

## Common product rules
44. One primary action per view.
45. When the AI response is missing: show the error, never an invented result. A recorded response is labelled.
46. Only Carbon components, colors, type and spacing. No own styles.
47. One time format: MM-DD HH:mm.
48. Everything works with the keyboard. Focus stays on the row or message I work with. If that control is gone, it goes to the title of the screen. A cluster opens with focus on its title. Closed content is skipped by Tab.

## Where the rules come from
Most navigation, filter and list rules come from an earlier prototype of mine. The decision form, AI response, Carbon, time and keyboard rules come from Phase A (docs/HANDOVER.md). The rest was decided on this screen.

## Not covered yet
- Does Reject need a reason too? Question for the SOC analyst.
- Loading, and an error for the whole screen.
- Small windows and phones.
- Search from inside a cluster: Back goes to the list, not to the first cluster.
- Long names: wrap or cut.
- What I see when all clusters and all alerts outside clusters are decided.
