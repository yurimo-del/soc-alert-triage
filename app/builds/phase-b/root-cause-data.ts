import { readFile } from "node:fs/promises";
import path from "node:path";
import { z } from "zod";
import type { Severity } from "../../../lib/schemas";
import { loadPrototypeAlerts } from "../../prototype/prototype-data";
import { SEVERITIES } from "../../prototype/triage-state";

// Server only. Builds both lenses for the root cause screen from the synthetic demo file,
// the eval alerts and the recorded severities. The UI never computes groups (contract v0.2).
// A broken or inconsistent data file is one whole-screen error (Q58), never invented groups.

export type ScreenAlert = { id: string; title: string; timestamp: string; severity: Severity | null };

export type PossibleAction = { id: string; label: string };

export type CauseGroup = {
  id: string;
  label: string;
  demoCritical: boolean;
  // All member alerts, in prototype list order. Counted in the title; listed for "No cause assigned".
  members: ScreenAlert[];
  // Cause path in file order, or null when the group has none (the "No cause assigned" group).
  causePath: ScreenAlert[] | null;
  possibleActions: PossibleAction[];
};

export type SeverityGroup = { id: string; label: string; alerts: ScreenAlert[] };

export type RootCauseData =
  | { status: "ready"; causeGroups: CauseGroup[]; severityGroups: SeverityGroup[] }
  | { status: "error"; reason: string };

const DemoFileSchema = z.object({
  synthetic: z.boolean(),
  alert_cause: z.record(z.string(), z.string().nullable()),
  cause_groups: z.array(
    z.object({
      demo_root_cause_id: z.string(),
      cause_label: z.string(),
      demo_critical: z.boolean().optional(),
      cause_path: z.array(z.string()),
      possible_actions: z.array(z.object({ id: z.string(), label: z.string() })),
    }),
  ),
});

type DemoFile = z.infer<typeof DemoFileSchema>;

// Literal path, so the build traces only this file (same pattern as prototype-data.ts).
const DEMO_FILE = path.join(process.cwd(), "data", "demo-root-cause.json");

const NO_CAUSE_ID = "no-cause";
const NO_CAUSE_LABEL = "No cause assigned";

function shortReason(error: unknown): string {
  if (error instanceof z.ZodError) {
    const issue = error.issues[0];
    return issue ? `Invalid demo data (${issue.path.join(".") || "root"}): ${issue.message}` : "unknown reason";
  }
  return error instanceof Error ? error.message : "unknown reason";
}

export async function loadRootCauseGroups(): Promise<RootCauseData> {
  try {
    const alerts = await loadPrototypeAlerts();
    const demo: DemoFile = DemoFileSchema.parse(JSON.parse(await readFile(DEMO_FILE, "utf8")));

    const byId = new Map<string, ScreenAlert>(
      alerts.map((a) => [a.id, { id: a.id, title: a.title, timestamp: a.timestamp, severity: a.result?.severity ?? null }]),
    );
    const ordered = alerts.map((a) => byId.get(a.id)!);

    // Reference checks. Dangling links make the file invalid (whole-screen error, Q58);
    // a missing alert_cause entry is treated as "no cause" (Q07 stays open, see DEV-LOG).
    const groupIds = new Set<string>();
    for (const group of demo.cause_groups) {
      if (groupIds.has(group.demo_root_cause_id)) throw new Error(`Duplicate cause group id: ${group.demo_root_cause_id}`);
      groupIds.add(group.demo_root_cause_id);
    }
    for (const [alertId, groupId] of Object.entries(demo.alert_cause)) {
      if (groupId !== null && !groupIds.has(groupId)) {
        throw new Error(`alert_cause for ${alertId} points to unknown group ${groupId}`);
      }
    }

    const built: CauseGroup[] = demo.cause_groups.map((group) => {
      const causePath = group.cause_path.map((alertId) => {
        const alert = byId.get(alertId);
        if (!alert) throw new Error(`cause_path of ${group.demo_root_cause_id} names unknown alert ${alertId}`);
        if ((demo.alert_cause[alertId] ?? null) !== group.demo_root_cause_id) {
          throw new Error(`cause_path of ${group.demo_root_cause_id} names ${alertId} from another group`);
        }
        return alert;
      });
      return {
        id: group.demo_root_cause_id,
        label: group.cause_label,
        demoCritical: group.demo_critical ?? false,
        members: ordered.filter((a) => demo.alert_cause[a.id] === group.demo_root_cause_id),
        causePath,
        possibleActions: group.possible_actions,
      };
    });
    // Critical point first (stable: with several demo_critical groups the first in file order opens).
    const causeGroups = built
      .sort((a, b) => Number(b.demoCritical) - Number(a.demoCritical))
      .filter((g) => g.members.length > 0);

    const noCause = ordered.filter((a) => (demo.alert_cause[a.id] ?? null) === null);
    if (noCause.length > 0) {
      causeGroups.push({
        id: NO_CAUSE_ID,
        label: NO_CAUSE_LABEL,
        demoCritical: false,
        members: noCause,
        causePath: null,
        possibleActions: [],
      });
    }

    const severityGroups: SeverityGroup[] = SEVERITIES.filter((s) => ordered.some((a) => a.severity === s)).map((s) => ({
      id: s,
      label: s,
      alerts: ordered.filter((a) => a.severity === s),
    }));
    const noResponse = ordered.filter((a) => a.severity === null);
    if (noResponse.length > 0) {
      severityGroups.push({ id: "none", label: "No recorded response", alerts: noResponse });
    }

    return { status: "ready", causeGroups, severityGroups };
  } catch (error) {
    return { status: "error", reason: shortReason(error) };
  }
}
