// Index only. Phase A and Phase B bring their own layouts. Carbon only (ADR-06).
import "@carbon/styles/css/styles.css";
import "./builds.css";
import { Theme } from "@carbon/react";
import { SiteHeader } from "../_components/site-header";

export default function Layout({ children }: LayoutProps<"/builds">) {
  return (
    <Theme theme="white" className="builds-page">
      <SiteHeader />
      {children}
    </Theme>
  );
}
