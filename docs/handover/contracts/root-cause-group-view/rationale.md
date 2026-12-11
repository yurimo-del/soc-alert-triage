# Rationale: root cause group view

Draft v0.2, AI-assisted, pending security expert review.

Each decision is marked **[skill/HANDOVER §x]** or **[own choice, no rule]**.

1. Two lenses in one `ContentSwitcher`, same accordion list in both. By cause is selected first. **[own choice, no rule]** HANDOVER has no switcher or lens rule. It was named in the brief.
2. The critical group is first and open by default in the cause lens (the severity lens opens Critical). Its "Critical point" `Tag` is of type `cyan` and sits in the group header, so it shows when the group is closed. **[own choice, no rule]** for the position, the default open state and `cyan`. `cyan` is not a severity or status colour in HANDOVER §1. The word keeps colour from being the only signal **[HANDOVER §6]**. Critical point is not severity: every alert row has its own severity tag, so a Critical alert outside the Critical point group is not hidden.
3. Cause path is an ordered `ContainedList`, the same component as the severity lens, with a "led to" line on every item except the last. **[HANDOVER §1 "Alert list"]** for the component. **[own choice, no rule]** for numbering the steps and for "led to". `ProgressIndicator` was dropped: it shows progress, not cause.
4. One primary action, "Apply to group", disabled until an action is chosen and the box is ticked. **[HANDOVER §2]** The label continues "Apply" from the prototype **[own choice, no rule]**, decided by the design lead. The tick reads "I reviewed the alerts in this group", not "I reviewed the evidence" (HANDOVER §2), because no evidence is shown on this screen. SOC-06 stays open. **[own choice, no rule]**
5. One group open at a time per lens, so one primary button exists. Each lens keeps its own open group, and drafts are kept per group across closing and lens switch. **[HANDOVER §2, §1 "Accordion"]** for one primary button. **[own choice, no rule]** for per-lens state.
6. The action form is the one in HANDOVER: `Dropdown` titled "Action" (starts empty), tick, button **[HANDOVER §1, §2]**. It shows only while the group has no decision. The decision is recorded on the group in a `Tile` that replaces the form, member alerts are not changed **[HANDOVER §8.4]** for the fields, **[own choice, no rule]** for group scope. The first field is "Recorded action". The tile says "Recorded. No action was run.", because Apply records a demo decision only. Decisions live in memory and are lost on reload, as in the prototype.
7. Group title is "<label> · N alerts". The severity lens has a last group "No recorded response" for alerts without severity. **[HANDOVER §8.6]** for both the count wording and alerts without a response sorting last. Groups with no alerts are not shown. **[own choice, no rule]**
8. "No cause assigned" lists its alerts with the same alert list as the severity lens, so every group has content in both lenses. Alerts are sorted as in the prototype list. **[own choice, no rule]**
9. Tags in the group header: "Synthetic, not expert-validated." in the cause lens, "Decided" in the cause lens only (a severity group is not a decision unit), "Recorded response" on severity groups, as in the prototype. **[own choice, no rule]**
10. The screen is at `/prototype/root-cause`, reached by URL only. The prototype screen does not change. It shows all 15 alerts and takes no decision state from the prototype. **[own choice, no rule]**
11. Empty, loading and error states use `Tile`, `SkeletonText`, `InlineNotification`. **[HANDOVER §7]** for empty and error. **[own choice, no rule]** for loading, which HANDOVER marks `[MISSING]`. A broken data file gives one error for the whole screen.
12. Demo behaviour that needs SOC input: the tick resets when the action changes, one action per group, no reject, `weak_fit_alerts` not shown. **[own choice, no rule]**

Where the `ux-rules` skill did not help: it is written to build screens and log gaps in a dev log, not to produce a contract. It gave no output format, no rule for what a contract contains, and no way to say "the rules were silent". I used its "no answer in the rules" steps (nearest rule, then log) by hand and recorded the result in `open-questions.md`. I did not edit the skill.

Not in this build (concept only): bubble view by criticality, cause tree or graph, a third lens, editing grouping rules.
