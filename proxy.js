import { NextResponse } from "next/server";
import { GATE_COOKIE, gateCodes, isValidToken } from "@/lib/gate";

// Runs before every page and photo: without the gate's cookie, visitors are sent
// to /gate, which remembers where they were going. With GATE_CODES unset the
// gate is off.
export async function proxy(request) {
  if (gateCodes().length === 0) return NextResponse.next();

  if (await isValidToken(request.cookies.get(GATE_COOKIE)?.value)) {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  const next = request.nextUrl.pathname + request.nextUrl.search;
  url.pathname = "/gate";
  url.search = next === "/" ? "" : `?next=${encodeURIComponent(next)}`;
  return NextResponse.redirect(url);
}

// Everything except the gate itself, Next.js's build files, the crane model and
// image files. Image files have to pass: the image optimiser (/_next/image, which
// is gated, so browsers need the cookie) fetches the originals without it.
export const config = {
  matcher: [
    "/((?!gate|_next/static|_next/webpack-hmr|models/|favicon.ico|.*\\.(?:jpg|jpeg|png|webp|avif|gif)$).*)",
  ],
};
