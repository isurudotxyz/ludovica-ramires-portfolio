"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./SectionNav.module.css";

export default function SectionNav({ sections }) {
  const pathname = usePathname();

  const isActive = (href) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <ol>
      {sections.map((s) => {
        const active = isActive(s.href);
        return (
          <li key={s.href} className={styles.item}>
            <span className={styles.arrow} aria-hidden="true">
              {active ? "→" : ""}
            </span>
            <Link href={s.href} aria-current={active ? "page" : undefined}>
              {s.label}
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
