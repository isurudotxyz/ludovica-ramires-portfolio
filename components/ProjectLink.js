"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// A project's title in the Index. It marks itself current when its project is
// open, and clicking it again closes the project (back to /work).
export default function ProjectLink({ slug, children }) {
  const pathname = usePathname();
  const href = `/work/${slug}`;
  const active = pathname === href;

  return (
    <Link
      href={active ? "/work" : href}
      aria-current={active ? "page" : undefined}
      scroll={!active}
    >
      {children}
    </Link>
  );
}
