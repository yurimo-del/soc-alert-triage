# Dry run: root cause group view contract

Draft v0, AI-assisted. English record of `root-cause-dry-run-ru.md` (Russian, dated 2026-12-09).

## Summary

- **Who and how:** a developer-style dry run done with ChatGPT, not the developer's own agent. Static read of the repo files on `main`. No code, build, lint or browser test was run, and no repo file was changed.
- **Verdict (source):** the screen structure and the Carbon component choices are clear enough to start. Behaviour (states, lens switching, the decision flow, errors, accessibility) is only partly specified, so an agent would have to make product decisions on its own. Security meaning is not validated.
- **Questions:** 74 (Q01 to Q74) plus the 5 SOC questions already open in `open-questions.md` items 1 to 5. The source says 74 questions do not mean 74 blockers; many close with one decision.
- **Contract errors found:** two, both checked below and both real.
- **Gate:** 10 decisions to agree before implementation starts. The rest can wait.
- **Source count mismatch:** the source summary says 20 P0, 33 P1, 15 P2 and 6 Engineering. Its question tables give 18 P0, 37 P1 and 13 P2 for Q01 to Q68, plus 6 Engineering questions (Q69 to Q74) with no priority. This record uses the table counts.
- **Verified:** the source's claim that `alert-001` and `alert-005` are both Critical holds. `data/fallback/alert-001.json` and `data/fallback/alert-005.json` both have `"severity": "Critical"`. `alert-001` has no cause and `alert-005` is in `rc-01`, the Critical point group (it feeds G3). The 15 alerts split 7 with a cause and 8 without, which matches `data/demo-root-cause.json`.

## Pre-implementation gate

Ten decisions the source asks to agree before code is written (source order). Agreeing each is not answering it here.

| # | Decision to agree |
|---|---|
| G1 | Route and entry point of the screen |
| G2 | How the 8 alerts of "No cause assigned" are shown |
| G3 | How Critical point and Critical severity are told apart |
| G4 | Analyst access to evidence before confirming |
| G5 | Synthetic-data marking always visible |
| G6 | Behaviour when a recorded response is missing |
| G7 | Meaning of Apply: records a demo decision only |
| G8 | Form and decision record never shown together |
| G9 | Drafts and open group kept across the two lenses |
| G10 | Storage model for group decisions |

## Contract errors found, checked against `screen.json`

### 1. Form and decision record can show together: real

- The `FormGroup` has `show: "lens == cause and group has possible_actions"` (`screen.json:22`).
- The decision `Tile` has `show: "group decided"` (`screen.json:27`).
- After Apply both conditions are true, so a literal build shows both. `catalog.md:19` says the record replaces the form, and the source cites HANDOVER §8.4 for the same rule. So `screen.json` contradicts the catalog.
- Fix proposed by the source: show the form only while the group is not decided. It is not applied here.

### 2. "No cause assigned" opens with no alert list: real

- The alert list in `screen.json:17` needs `lens == severity`. The cause path list in `screen.json:19` needs `lens == cause and group has cause_path`.
- "No cause assigned" is built from `alert_cause: null`. In `data/demo-root-cause.json` that is 8 of 15 alerts, and the group has no `cause_path` and no `possible_actions`.
- So in the cause lens it opens with only the "Synthetic, not expert-validated." tag. The 8 alerts are not listed.
- `open-questions.md` item 9 decided that the group exists. It did not decide what it contains.

## Questions by owner

Owners: Design lead, Security reviewer, Engineering, Already decided.

- **Security reviewer:** only questions about the meaning of security data or rules (what an action does, causality, which evidence is needed, who may act, open items 1 to 5).
- **Design lead:** how risk is shown (labels, visibility, order, wording, telling Critical point from Critical severity), plus layout, interaction, states and accessibility.
- **Both parts:** owner is Design lead, and the notes say "needs SOC input".
- **Already decided:** only when `open-questions.md` items 6 to 13 answer the question. None qualified. Items 8, 9, 10 and 12 come near (Q35, Q37, Q38, Q60) but decide the component or the group's existence, not the point asked, so those rows keep a normal owner.
- **Gate:** the gate item whose agreement closes the question, or "none".
- The questions are not answered here.

| ID | Question | Pri | Owner | Gate | Notes |
|---|---|---|---|---|---|
| Q01 | URL of the new screen: `/prototype/root-cause`, another route, or a mode inside `/prototype`? | P1 | Design lead | G1 | |
| Q02 | How does the user reach the screen and get back, given no navigation in the header? | P1 | Design lead | G1 | |
| Q03 | Does the screen show all alerts, only Needs review, or also Done? | P1 | Design lead | none | |
| Q04 | Should individual decision state from the existing prototype be available here? | P1 | Design lead | none | |
| Q05 | Does the local contract override HANDOVER.md when they conflict? | P1 | Design lead | none | |
| Q06 | Which fields of `demo-root-cause.json` are required and which optional? | P1 | Engineering | none | |
| Q07 | An alert id missing from `alert_cause`: no cause, or a data error? | P1 | Engineering | none | |
| Q08 | `alert_cause` points to a group that does not exist: what happens? | P1 | Engineering | none | |
| Q09 | `cause_path` has an unknown alert or one from another group: what happens? | P0 | Engineering | none | |
| Q10 | Must `cause_path` contain every alert of the group, or may it cover only part? | P0 | Security reviewer | none | Causality scope. Source SOC-08 |
| Q11 | Are single-alert groups allowed, and what is their cause path? | P1 | Engineering | none | |
| Q12 | Several groups with `demo_critical: true`, or none: what happens? | P1 | Engineering | none | |
| Q13 | `cause_path` order differs from timestamps: show as given or treat as invalid? | P0 | Engineering | none | |
| Q14 | May a group action be applied when a member alert has no valid recorded response? | P0 | Security reviewer | G6 | What an action may cover. Source SOC-09 |
| Q15 | How to treat `weak_fit_alerts`, which is not shown in `screen.json`? | P0 | Design lead | none | Needs SOC input. Source SOC-07 |
| Q16 | How to handle duplicate group, alert or action ids? | P1 | Engineering | none | |
| Q17 | Is the ContentSwitcher full width or limited? | P2 | Design lead | none | |
| Q18 | Is the Accordion full width or limited to the existing 56rem content width? | P2 | Design lead | none | |
| Q19 | Does the ContentSwitcher stay fixed while scrolling? | P1 | Design lead | none | |
| Q20 | Keep the prototype footer about synthetic data and recorded responses? | P1 | Design lead | G5 | |
| Q21 | Which spacing between switcher, groups, tags, path and form? | P2 | Design lead | none | |
| Q22 | Does the 32rem form width from HANDOVER §3 still apply? | P2 | Design lead | none | |
| Q23 | Long group or action names: wrap, truncate or tooltip? | P2 | Design lead | none | |
| Q24 | Where do severity tags show? The catalog describes them, `screen.json` has none. | P1 | Design lead | none | |
| Q25 | Are small window sizes supported? HANDOVER covers desktop only. | P2 | Design lead | none | |
| Q26 | Which lens is selected on first open? `initial $lens` is not set. | P1 | Design lead | G9 | |
| Q27 | Can the single open group be closed, or must one stay open? | P1 | Design lead | G9 | |
| Q28 | Which group opens on the first switch to By severity? | P1 | Design lead | G9 | |
| Q29 | Back in By cause: restore the previously open group or reopen Critical point? | P1 | Design lead | G9 | |
| Q30 | Is scroll position kept when switching lens? | P2 | Design lead | none | |
| Q31 | Are the chosen action and checkbox kept when a group is closed? | P1 | Design lead | G9 | |
| Q32 | Is an unfinished decision kept when switching lens? | P1 | Design lead | G9 | |
| Q33 | Sort order of alerts inside a severity group: time, id or source order? | P2 | Design lead | none | |
| Q34 | Show a group decision mark in the severity lens? | P1 | Design lead | none | |
| Q35 | What does "No cause assigned" show: the same list as the severity lens? | P0 | Design lead | G2 | |
| Q36 | How to show group alerts that are not in its cause path, if they appear? | P1 | Design lead | G2 | Closed only if G2 covers every cause group |
| Q37 | Should Critical point show in the closed group header? The Tag is inside the content now. | P0 | Design lead | G3 | |
| Q38 | Should the synthetic label show on closed groups, where headers already make causal claims? | P0 | Design lead | G5 | |
| Q39 | Where is the origin of recorded severity shown? The severity lens has no "Recorded response (fallback)" label. | P0 | Design lead | G5 | |
| Q40 | Can alert details be opened from the cause path or a severity group? Rows are read-only now. | P0 | Design lead | G4 | Which evidence: see Q42. Source SOC-06 |
| Q41 | How to show a Critical alert with no cause without implying the Critical point group covers all Critical threats? | P0 | Design lead | G3 | Source SOC-10 |
| Q42 | Which evidence must the analyst review before ticking "I reviewed the evidence"? | P0 | Security reviewer | G4 | Source SOC-06 |
| Q43 | Does the evidence tick reset when the chosen action changes? | P0 | Design lead | none | Needs SOC input. Source SOC-13 |
| Q44 | Is there a default action, or does the Dropdown start empty? | P1 | Design lead | none | |
| Q45 | Can the analyst reject all suggested actions? There is no Reject here. | P0 | Design lead | none | Needs SOC input. Source SOC-11 |
| Q46 | Can several actions be chosen, or one per group lifetime? | P0 | Design lead | none | Needs SOC input. Source SOC-12 |
| Q47 | How is it shown that Apply only records a demo decision and does not run the action? | P0 | Design lead | G7 | |
| Q48 | How is a second Apply prevented after the first decision? | P0 | Design lead | G8 | |
| Q49 | Store the action id together with its label? `screen.json` only uses the label. | P1 | Engineering | none | |
| Q50 | Show a Decided status in the closed group header? | P1 | Design lead | none | |
| Q51 | Group decisions: in memory like the prototype, or kept across reload? | P1 | Engineering | G10 | |
| Q52 | Does the group stay open after Apply? | P1 | Design lead | none | |
| Q53 | Does group order change after a decision? | P1 | Design lead | none | |
| Q54 | Does the Critical point mark stay after a decision? | P1 | Design lead | G3 | |
| Q55 | Name of the first decision record field: Chosen, Approved or Applied action? | P0 | Design lead | G7 | Needs SOC input. The words differ in meaning |
| Q56 | What happens to a draft or record if group members or actions change? | P1 | Engineering | none | |
| Q57 | Is the ContentSwitcher usable while loading? | P2 | Design lead | none | |
| Q58 | Does the severity lens still work if `demo-root-cause.json` is missing or invalid? | P1 | Design lead | none | |
| Q59 | Does an error in one alert or group block the whole screen or only that part? | P1 | Design lead | none | |
| Q60 | Does SkeletonText, Tile or InlineNotification replace the whole Accordion? | P1 | Design lead | none | Item 10 chose the components, not this |
| Q61 | Is a Retry needed for a load error? | P2 | Design lead | none | |
| Q62 | Which technical error reasons may the user see, and which stay in logs? | P1 | Engineering | none | |
| Q63 | Where does focus go after Apply, when the form leaves the DOM? | P1 | Design lead | none | |
| Q64 | How does a screen reader learn that the decision was recorded? | P1 | Design lead | none | |
| Q65 | Where does focus go after switching lens? | P2 | Design lead | none | |
| Q66 | Arrow-key navigation between groups, or the Carbon Accordion default only? | P2 | Design lead | none | |
| Q67 | How are unique ids built for each group's Dropdown, Checkbox and related elements? | P2 | Engineering | none | |
| Q68 | Are loading and error states announced to screen readers automatically? | P1 | Design lead | none | |
| Q69 | Where does the `RootCauseGroup` schema live: `lib/schemas/` or next to the screen? | n/a | Engineering | none | |
| Q70 | Split out a shared loader for raw alerts and recorded responses? | n/a | Engineering | none | |
| Q71 | Where do group state and types live: shared triage state or a new module? | n/a | Engineering | none | |
| Q72 | Does `outputFileTracingIncludes` need the new route and JSON? | n/a | Engineering | none | |
| Q73 | Is `screen.json` a human-readable contract only, or input to a runtime renderer? | n/a | Engineering | none | |
| Q74 | Which automated tests must ship with the new screen? | n/a | Engineering | none | |

## Not changed

`screen.json`, `catalog.md`, `open-questions.md`, the `ux-rules` skill and the Russian source are untouched. The source also suggests new contract documents (data contract, behaviour, acceptance criteria) and a pre-implementation dry run step in the skill. Those are for later.
