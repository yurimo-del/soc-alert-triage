import type { Metadata } from "next";
import { loadRootCauseGroups } from "./root-cause-data";
import { RootCauseApp } from "./root-cause-app";
import "./root-cause.css";

export const metadata: Metadata = {
  title: "Prototype: root cause groups | SOC Alert Triage",
  description:
    "Prototype built from the root cause group view contract v0.2 on IBM Carbon. Synthetic demo data only. State resets on reload.",
};

export default async function RootCausePage() {
  const data = await loadRootCauseGroups();
  return <RootCauseApp data={data} />;
}
