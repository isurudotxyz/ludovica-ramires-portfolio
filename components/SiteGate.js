"use client";

import CraneGate from "./crane-gate/CraneGate";
import { unlock } from "@/app/gate/actions";

// After unlocking: the page the visitor first asked for, if it's on this site.
function destination() {
  const next = new URLSearchParams(window.location.search).get("next");
  return next && next.startsWith("/") && !next.startsWith("//") ? next : "/";
}

// The crane gate, checking codes on the server. Once the sign has been lifted
// away, a full page load takes the visitor in with the new cookie.
export default function SiteGate() {
  return (
    <CraneGate
      check={unlock}
      onUnlock={() => window.location.replace(destination())}
      engraving="Work in progress"
      hint="Enter the code"
      minGateWidth={300}
    />
  );
}
