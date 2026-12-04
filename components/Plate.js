import Image from "next/image";
import Link from "next/link";
import styles from "./Plate.module.css";

const COLS = 8;
const COLS_SM = 6;

// How many columns a grid-column value like "3 / -1" or "1 / span 5" covers.
function spanOf(value, cols) {
  const [start, end] = value.split("/").map((s) => s.trim());
  if (end.startsWith("span")) return Number(end.replace("span", ""));
  const to = Number(end) < 0 ? cols + 2 + Number(end) : Number(end);
  return to - Number(start);
}

// One photograph and its caption. With a `caption` placement the figure spans
// the whole row and the caption moves into the empty columns beside the image.
export default function Plate({
  image,
  number,
  text,
  alt,
  col,
  colSm,
  drop,
  caption,
  id,
  href,
  preload = false,
}) {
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

  const img = (
    <Image
      src={image.src}
      width={image.width}
      height={image.height}
      sizes={sizes}
      alt={alt}
      preload={preload}
      className={styles.image}
    />
  );

  return (
    <figure id={id} className={side ? styles.plateSide : styles.plate} style={vars}>
      <div className={styles.frame}>
        {href ? (
          // The caption link is the one keyboard and screen-reader users get;
          // this one just makes the whole photo clickable.
          <Link href={href} tabIndex={-1} aria-hidden="true" className={styles.imageLink}>
            {img}
          </Link>
        ) : (
          img
        )}
      </div>
      <figcaption className={styles.caption} data-text>
        <span className={styles.no}>{number}</span>
        {text && <span>{href ? <Link href={href}>{text}</Link> : text}</span>}
      </figcaption>
    </figure>
  );
}
