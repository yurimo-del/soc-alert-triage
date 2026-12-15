// Carbon and the shared prototype CSS (proto-* classes), same as app/prototype/layout.tsx.
import "@carbon/styles/css/styles.css";
import "../../prototype/prototype.css";

export default function PhaseBLayout({ children }: LayoutProps<"/builds/phase-b">) {
  return children;
}
