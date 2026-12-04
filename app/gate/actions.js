"use server";

import { cookies } from "next/headers";
import { GATE_COOKIE, GATE_MAX_AGE, gateCodes, tokenFor } from "@/lib/gate";

// Checks a code on the server. A right code sets the cookie that proxy.js looks
// for; a wrong one waits a moment, which makes guessing codes slow.
export async function unlock(code) {
  const value = String(code);

  if (!gateCodes().includes(value)) {
    await new Promise((resolve) => setTimeout(resolve, 400));
    return false;
  }

  const store = await cookies();
  store.set(GATE_COOKIE, await tokenFor(value), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: GATE_MAX_AGE,
  });
  return true;
}
