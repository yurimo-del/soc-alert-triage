import { Header, HeaderName, SkeletonText, Theme } from "@carbon/react";
import "./root-cause.css";

// Loading state while group data loads (contract v0.2; HANDOVER has no loading rule).
// The prototype loads server-side and has no skeleton, so this follows the contract
// component choice and keeps the same frame. See DEV-LOG (N1).
export default function Loading() {
  return (
    <Theme theme="white" className="proto-app">
      <Header aria-label="SOC root cause groups">
        <HeaderName prefix="SOC">Root cause groups</HeaderName>
      </Header>
      <main className="proto-main">
        <div className="rc-scroll">
          <div className="rc-content" aria-label="Loading">
            <SkeletonText paragraph lineCount={4} />
          </div>
        </div>
      </main>
    </Theme>
  );
}
