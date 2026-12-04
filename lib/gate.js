// The password gate's shared rules, used by proxy.js (which blocks every page
// until the gate is passed) and by the gate's Server Action (which checks a code).
//
// The codes live in the GATE_CODES environment variable (comma-separated, six
// digits each), so they never reach the browser. With GATE_CODES unset the gate
// is off and the site is open.

export const GATE_COOKIE = "lr_gate";
export const GATE_MAX_AGE = 60 * 60 * 24 * 30; // a visitor stays in for 30 days

export function gateCodes() {
  return (process.env.GATE_CODES ?? "")
    .split(",")
    .map((code) => code.trim())
    .filter(Boolean);
}

// The cookie holds a hash of the code, not "yes": it can't be made up without
// knowing a code, and changing GATE_CODES signs everyone out.
export async function tokenFor(code) {
  const bytes = new TextEncoder().encode(`lr-gate:${code}`);
  const hash = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(hash), (b) => b.toString(16).padStart(2, "0")).join("");
}

export async function isValidToken(token) {
  if (!token) return false;
  const tokens = await Promise.all(gateCodes().map(tokenFor));
  return tokens.includes(token);
}
