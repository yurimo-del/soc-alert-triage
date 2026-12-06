# Rationale: root cause group view

Draft v0, AI-assisted, pending security expert review.

Each decision is marked **[skill/HANDOVER §x]** or **[own choice, no rule]**.

1. Two lenses in one `ContentSwitcher`, same accordion list in both. **[own choice, no rule]** HANDOVER has no switcher or lens rule. It was named in the brief.
2. The critical group is first and open by default, with a "Critical point" `Tag` of type `cyan`. **[own choice, no rule]** for the position, the default open state and `cyan`. `cyan` is not a severity or status colour in HANDOVER §1. The word keeps colour from being the only signal **[HANDOVER §6]**.
3. Cause path is an ordered `ContainedList`, the same component as the severity lens, with a "led to" line on every item except the last. **[HANDOVER §1 "Alert list"]** for the component. **[own choice, no rule]** for numbering the steps and for "led to". `ProgressIndicator` was dropped: it shows progress, not cause.
4. One primary action, "Apply to group", disabled until an action is chosen and the box is ticked. **[HANDOVER §2]** The label continues "Apply" from the prototype **[own choice, no rule]**, decided by the design lead.
5. One group open at a time, so one primary button exists. **[HANDOVER §2, §1 "Accordion"]**
6. The action form is the one in HANDOVER: `Dropdown` titled "Action", tick, button **[HANDOVER §1, §2]**. The decision is recorded on the group in a `Tile`, member alerts are not changed **[HANDOVER §8.4]** for the fields, **[own choice, no rule]** for group scope.
7. Group title is "<label> · N alerts". The severity lens has a last group "No recorded response" for alerts without severity. **[HANDOVER §8.6]** for both the count wording and alerts without a response sorting last. Groups with no alerts are not shown. **[own choice, no rule]**
8. Empty, loading and error states use `Tile`, `SkeletonText`, `InlineNotification`. **[HANDOVER §7]** for empty and error. **[own choice, no rule]** for loading, which HANDOVER marks `[MISSING]`.

Where the `ux-rules` skill did not help: it is written to build screens and log gaps in a dev log, not to produce a contract. It gave no output format, no rule for what a contract contains, and no way to say "the rules were silent". I used its "no answer in the rules" steps (nearest rule, then log) by hand and recorded the result in `open-questions.md`. I did not edit the skill.

Not in this build (concept only): bubble view by criticality, cause tree or graph, a third lens, editing grouping rules.
