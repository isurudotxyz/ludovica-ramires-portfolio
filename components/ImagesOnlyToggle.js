"use client";

import { useEffect, useState } from "react";
import styles from "./ImagesOnlyToggle.module.css";

export default function ImagesOnlyToggle({ count, label = "Images" }) {
  const [on, setOn] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    root.toggleAttribute("data-images-only", on);
    return () => root.removeAttribute("data-images-only");
  }, [on]);

  return (
    <div className={styles.toggle}>
      <label className={styles.label}>
        <input
          type="checkbox"
          checked={on}
          onChange={(e) => setOn(e.target.checked)}
          className={styles.box}
        />
        Images only
      </label>
      <span className={styles.count}>{count} {count === 1 ? label.replace(/s$/, "") : label}</span>
    </div>
  );
}
