"use client";

import {
  Accordion,
  AccordionItem,
  Button,
  Checkbox,
  ContainedList,
  ContainedListItem,
  ContentSwitcher,
  Dropdown,
  FormGroup,
  Header,
  HeaderName,
  InlineNotification,
  Stack,
  Switch,
  Tag,
  Theme,
  Tile,
} from "@carbon/react";
import type { ReactNode } from "react";
import { useState } from "react";
import { SEVERITY_TAG, shortTime } from "../../prototype/triage-state";
import type { CauseGroup, PossibleAction, RootCauseData, ScreenAlert, SeverityGroup } from "./root-cause-data";

// Client screen for contract v0.2 (docs/handover/contracts/root-cause-group-view/).
// All state is in memory: a reload resets it, same as the prototype (G10/Q51).

type Lens = "cause" | "severity";

// What the analyst has set for a group that has no decision yet. Kept per group across
// closing the group and switching lens (G9). The tick resets when the action changes (Q43).
type GroupDraft = { actionId: string | null; ticked: boolean };

// What was applied to a group. The record replaces the form (Fix 1); alerts do not change.
type GroupDecision = { actionId: string; actionLabel: string; ticked: boolean; decidedAt: string };

const EMPTY_DRAFT: GroupDraft = { actionId: null, ticked: false };

// Carbon's Dropdown types omit null, but the control accepts it for "nothing chosen".
const NOTHING_CHOSEN = null as unknown as PossibleAction;

const countLabel = (n: number) => (n === 1 ? "1 alert" : `${n} alerts`);

// A read-only field: label-01 above body-01 (same pattern as the prototype detail).
function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <p className="proto-label">{label}</p>
      <div className="proto-body">{children}</div>
    </div>
  );
}

// One alert row: severity tag and time on the meta line, then "id: title".
// No tag when the alert has no recorded severity (contract catalog).
function AlertRow({ alert }: { alert: ScreenAlert }) {
  return (
    <ContainedListItem className="proto-row">
      <span className="proto-row__top">
        <span className="proto-row__meta">
          {alert.severity && (
            <Tag size="sm" type={SEVERITY_TAG[alert.severity]}>
              {alert.severity}
            </Tag>
          )}
          <span className="proto-helper">{shortTime(alert.timestamp)}</span>
        </span>
      </span>
      <span className="proto-row__title">
        {alert.id}: {alert.title}
      </span>
    </ContainedListItem>
  );
}

// One cause path step: step number and severity tag, then "id: title", time, and "led to"
// on every item except the last (contract screen.json).
function CausePathRow({ alert, step, isLast }: { alert: ScreenAlert; step: number; isLast: boolean }) {
  return (
    <ContainedListItem className="proto-row">
      <span className="proto-row__top">
        <span className="proto-row__meta">
          <span className="proto-helper">{step}.</span>
          {alert.severity && (
            <Tag size="sm" type={SEVERITY_TAG[alert.severity]}>
              {alert.severity}
            </Tag>
          )}
        </span>
      </span>
      <span className="proto-row__title">
        {alert.id}: {alert.title}
      </span>
      <span className="proto-helper proto-row__links">{shortTime(alert.timestamp)}</span>
      {!isLast && <span className="proto-helper proto-row__links">led to</span>}
    </ContainedListItem>
  );
}

function Shell({ children }: { children: ReactNode }) {
  return (
    // Carbon's ready CSS defines its color tokens only inside a theme class, so the app sits in a Theme.
    <Theme theme="white" className="proto-app">
      <Header aria-label="SOC root cause groups">
        <HeaderName prefix="SOC">Root cause groups</HeaderName>
      </Header>
      <main className="proto-main">
        <div className="rc-scroll">
          <div className="rc-content">{children}</div>
        </div>
      </main>
    </Theme>
  );
}

export function RootCauseApp({ data }: { data: RootCauseData }) {
  const [lens, setLens] = useState<Lens>("cause");
  // Each lens keeps its own open group (G9). Severity falls back to the first shown group
  // when there is no Critical group (N4, see DEV-LOG).
  const [openByLens, setOpenByLens] = useState<Record<Lens, string | null>>(() => ({
    cause:
      data.status === "ready"
        ? (data.causeGroups.find((g) => g.demoCritical)?.id ?? data.causeGroups[0]?.id ?? null)
        : null,
    severity:
      data.status === "ready"
        ? (data.severityGroups.find((g) => g.id === "Critical")?.id ?? data.severityGroups[0]?.id ?? null)
        : null,
  }));
  const [drafts, setDrafts] = useState<Record<string, GroupDraft>>({});
  const [decisions, setDecisions] = useState<Record<string, GroupDecision>>({});

  if (data.status === "error") {
    // One error for the whole screen: it replaces the switcher and the accordion (Q58).
    return (
      <Shell>
        <InlineNotification
          kind="error"
          lowContrast
          hideCloseButton
          title="Groups not available"
          subtitle={data.reason || "unknown reason"}
        />
      </Shell>
    );
  }

  const draftOf = (groupId: string) => drafts[groupId] ?? EMPTY_DRAFT;
  const setDraft = (groupId: string, draft: GroupDraft) =>
    setDrafts((d) => ({ ...d, [groupId]: draft }));

  const apply = (group: CauseGroup) => {
    const draft = draftOf(group.id);
    const action = group.possibleActions.find((a) => a.id === draft.actionId);
    if (!action || !draft.ticked) return;
    setDecisions((d) => ({
      ...d,
      [group.id]: {
        actionId: action.id,
        actionLabel: action.label,
        ticked: draft.ticked,
        decidedAt: new Date().toISOString(),
      },
    }));
  };

  // One group open at a time per lens. Clicking the open group closes it (Carbon default, Q27 open).
  const toggle = (groupId: string) =>
    setOpenByLens((o) => ({ ...o, [lens]: o[lens] === groupId ? null : groupId }));

  const decisionTile = (decision: GroupDecision) => (
    <Tile className="proto-record">
      <Stack gap={3}>
        <Field label="Recorded action">{decision.actionLabel}</Field>
        <Field label="I reviewed the alerts in this group">Yes</Field>
        <Field label="Decided">{shortTime(decision.decidedAt)}</Field>
        <p className="proto-body">Recorded. No action was run.</p>
      </Stack>
    </Tile>
  );

  const actionForm = (group: CauseGroup) => {
    const draft = draftOf(group.id);
    const selected = group.possibleActions.find((a) => a.id === draft.actionId) ?? NOTHING_CHOSEN;
    return (
      <div className="proto-form-area">
        <FormGroup legendText="Your decision" className="proto-form">
          <Stack gap={5}>
            <Dropdown<PossibleAction>
              id={`${group.id}-action`}
              titleText="Action"
              label="Choose your action"
              helperText="Applies to the group. Member alerts stay as they are."
              items={group.possibleActions}
              itemToString={(item) => item?.label ?? ""}
              selectedItem={selected}
              onChange={({ selectedItem }) =>
                setDraft(group.id, { actionId: selectedItem?.id ?? null, ticked: false })
              }
              autoAlign
            />
            <Checkbox
              id={`${group.id}-reviewed`}
              labelText="I reviewed the alerts in this group"
              checked={draft.ticked}
              onChange={(_, { checked }) => setDraft(group.id, { ...draft, ticked: checked })}
            />
            <div>
              <Button
                kind="primary"
                disabled={draft.actionId === null || !draft.ticked}
                onClick={() => apply(group)}
              >
                Apply to group
              </Button>
            </div>
          </Stack>
        </FormGroup>
      </div>
    );
  };

  const causeTitle = (group: CauseGroup) => (
    <span className="rc-group-title">
      <span>
        {group.label} · {countLabel(group.members.length)}
      </span>
      {group.demoCritical && (
        <Tag size="sm" type="cyan">
          Critical point
        </Tag>
      )}
      <Tag size="sm" type="cool-gray">
        Synthetic, not expert-validated.
      </Tag>
      {decisions[group.id] && (
        <Tag size="sm" type="green">
          Decided
        </Tag>
      )}
    </span>
  );

  const severityTitle = (group: SeverityGroup, count: number) => (
    <span className="rc-group-title">
      <span>
        {group.label} · {countLabel(count)}
      </span>
      {group.id !== "none" && (
        <Tag size="sm" type="cool-gray">
          Recorded response
        </Tag>
      )}
    </span>
  );

  const alertList = (alerts: ScreenAlert[]) =>
    alerts.length === 0 ? (
      <p className="proto-body">No alerts in this view.</p>
    ) : (
      <ContainedList kind="on-page" aria-label="Alerts in group">
        {alerts.map((a) => (
          <AlertRow key={a.id} alert={a} />
        ))}
      </ContainedList>
    );

  const isEmpty = data.causeGroups.length === 0 && data.severityGroups.length === 0;

  return (
    <Shell>
      {isEmpty ? (
        <Tile>
          <p className="proto-body">No alert groups in this view.</p>
        </Tile>
      ) : (
        <>
          <ContentSwitcher
            size="md"
            aria-label="Group alerts by"
            selectedIndex={lens === "cause" ? 0 : 1}
            onChange={({ name }) => setLens(name === "severity" ? "severity" : "cause")}
          >
            <Switch name="cause" text="By cause" />
            <Switch name="severity" text="By severity" />
          </ContentSwitcher>

          {lens === "cause" ? (
            <Accordion align="start" size="sm" aria-label="Alert groups">
              {data.causeGroups.map((group) => {
                const decision = decisions[group.id];
                return (
                  <AccordionItem
                    key={group.id}
                    title={causeTitle(group)}
                    open={openByLens.cause === group.id}
                    onHeadingClick={() => toggle(group.id)}
                  >
                    {group.causePath ? (
                      <ContainedList kind="on-page" aria-label="Cause path, oldest first">
                        {group.causePath.map((a, i) => (
                          <CausePathRow
                            key={a.id}
                            alert={a}
                            step={i + 1}
                            isLast={i === group.causePath!.length - 1}
                          />
                        ))}
                      </ContainedList>
                    ) : (
                      alertList(group.members)
                    )}
                    {group.possibleActions.length > 0 &&
                      (decision ? decisionTile(decision) : actionForm(group))}
                  </AccordionItem>
                );
              })}
            </Accordion>
          ) : (
            <Accordion align="start" size="sm" aria-label="Alert groups">
              {data.severityGroups.map((group) => (
                <AccordionItem
                  key={group.id}
                  title={severityTitle(group, group.alerts.length)}
                  open={openByLens.severity === group.id}
                  onHeadingClick={() => toggle(group.id)}
                >
                  {alertList(group.alerts)}
                </AccordionItem>
              ))}
            </Accordion>
          )}
        </>
      )}
    </Shell>
  );
}
