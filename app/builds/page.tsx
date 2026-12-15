import type { Metadata } from "next";
import { ClickableTile, Stack } from "@carbon/react";

export const metadata: Metadata = {
  title: "Builds | SOC Alert Triage",
  description: "Two builds made by a developer and his AI agent from the handover.",
};

// Carbon's ClickableTile types omit `target`, but it passes extra props to the anchor.
const NEW_TAB = { target: "_blank" };

const builds = [
  {
    href: "/builds/phase-a",
    title: "Phase A: triage flow",
    summary: "Built from HANDOVER v0.1.",
  },
  {
    href: "/builds/phase-b",
    title: "Phase B: root cause view",
    summary: "Built from contract v0.2. It replaced the paused \"Decision review\" brief.",
  },
];

export default function BuildsIndexPage() {
  return (
    <main className="builds-main">
      <Stack gap={7}>
        <header>
          <h1 className="builds-title">Builds</h1>
          <p className="builds-status">
            Built by a developer and his AI agent from my handover. Only paths changed.
          </p>
        </header>
        <ul className="builds-links">
          {builds.map((b) => (
            <li key={b.href}>
              {/* Plain anchor (full page load), so each build's Carbon CSS stays separate. */}
              <ClickableTile href={b.href} rel="noopener noreferrer" {...NEW_TAB}>
                <h2 className="builds-link-title">{b.title}</h2>
                <p className="builds-link-summary">{b.summary}</p>
              </ClickableTile>
            </li>
          ))}
        </ul>
      </Stack>
    </main>
  );
}
