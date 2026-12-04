import Image from "next/image";
import Link from "next/link";
import { selected, projectBySlug } from "@/data/works";
import styles from "./HomeGallery.module.css";

// Photo heights, the gap after each photo and the drift speed, all in stage
// units (1 unit is about 1% of the screen height). Because everything is in the
// same unit, one loop takes the same time on every screen size.
const SIZES = { s: 40, m: 62, l: 82 };
const GAP = 14;
const SPEED = 5; // units per second

// The landing view: the selected photographs in one row, drifting slowly to the
// left in an endless loop. Each photo and its project name open that project.
export default function HomeGallery() {
  const photos = selected.map((item) => {
    const project = projectBySlug[item.slug];
    const image = project?.images[item.image ?? 0];
    if (!image) {
      throw new Error(
        `HomeGallery: no image ${item.image ?? 0} in project "${item.slug}" (data/works.js)`,
      );
    }
    const height = SIZES[item.size ?? "m"];
    const width = (height * image.width) / image.height;
    return { key: `${item.slug}-${item.image ?? 0}`, project, image, height, width };
  });

  const loop = photos.reduce((sum, p) => sum + p.width + GAP, 0);
  const stage = { "--loop": `${(loop / SPEED).toFixed(1)}s`, "--gap": GAP };

  // The list is rendered twice, side by side. The track moves left by exactly
  // one list's width and starts again, so the seam is invisible.
  const list = (copy) =>
    photos.map((p, i) => (
      <li
        key={p.key}
        className={styles.item}
        style={{ "--h": p.height, "--w": p.width.toFixed(2) }}
      >
        <figure className={styles.figure}>
          <Link
            href={`/work/${p.project.slug}`}
            className={styles.photoLink}
            tabIndex={-1}
            aria-hidden="true"
          >
            <Image
              src={p.image.src}
              width={p.image.width}
              height={p.image.height}
              sizes={`${Math.ceil(p.width)}vh`}
              alt={p.image.alt ?? ""}
              preload={copy === 0 && i < 3}
              className={styles.photo}
            />
          </Link>
          <figcaption className={styles.caption} data-text>
            <span className={styles.no}>{p.project.no}</span>
            <Link href={`/work/${p.project.slug}`}>
              <em>{p.project.title}</em>
            </Link>
          </figcaption>
        </figure>
      </li>
    ));

  return (
    <div className={styles.stage} style={stage}>
      <div className={styles.track}>
        <ul className={styles.list}>{list(0)}</ul>
        <ul className={styles.list} aria-hidden="true" inert>
          {list(1)}
        </ul>
      </div>
    </div>
  );
}
