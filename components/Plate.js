import Image from "next/image";
import { coverOf } from "@/data/works";
import styles from "./Plate.module.css";

const COLS = 8;
const COLS_SM = 6;
const KIND_LABEL = { commissioned: "Commissioned", personal: "Personal" };

// How many columns a grid-column value like "3 / -1" or "1 / span 5" covers.
function spanOf(value, cols) {
  const [start, end] = value.split("/").map((s) => s.trim());
  if (end.startsWith("span")) return Number(end.replace("span", ""));
  const to = Number(end) < 0 ? cols + 2 + Number(end) : Number(end);
  return to - Number(start);
}

// The grey caption line: only the fields that exist, joined with " · ".
function metaLine(project) {
  const client =
    project.client && project.client !== project.title ? project.client : null;
  return [
    KIND_LABEL[project.kind],
    client,
    project.brief,
    project.place,
    project.year,
  ]
    .filter(Boolean)
    .join(" · ");
}

// One project cover and its caption. With a `caption` placement the figure spans
// the whole row and the caption moves into the empty columns beside the image.
export default function Plate({
  project,
  col,
  colSm,
  drop,
  caption,
  preload = false,
}) {
  const cover = coverOf(project);
  const side = Boolean(caption);

  const vars = {
    "--col": side ? "1 / -1" : col,
    "--col-sm": side ? "1 / -1" : colSm,
    "--frame-col": col,
    "--frame-col-sm": colSm,
    "--cap-col": caption?.col,
    "--cap-align": caption?.align,
    "--drop": drop,
  };

  // The content area is roughly two thirds of the viewport on desktop.
  const sizes = `(min-width: 48rem) ${Math.round((66 * spanOf(col, COLS)) / COLS)}vw, ${Math.round(
    (100 * spanOf(colSm, COLS_SM)) / COLS_SM,
  )}vw`;

  return (
    <figure
      id={project.slug}
      className={side ? styles.plateSide : styles.plate}
      style={vars}
    >
      <div className={styles.frame}>
        <Image
          src={cover.src}
          width={cover.width}
          height={cover.height}
          sizes={sizes}
          alt={cover.alt ?? project.title}
          preload={preload}
          className={styles.image}
        />
      </div>
      <figcaption className={styles.caption} data-text>
        <span className={styles.no}>{project.no}</span>
        <span>
          <em>{project.title}</em>
          <br />
          <span className={styles.meta}>{metaLine(project)}</span>
        </span>
      </figcaption>
    </figure>
  );
}
