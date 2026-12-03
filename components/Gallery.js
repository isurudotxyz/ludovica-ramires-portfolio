import { kinds, layout, projectBySlug } from "@/data/works";
import Plate from "./Plate";
import styles from "./Gallery.module.css";

// The homepage covers: one run per group (commissioned, then personal),
// each composed row by row from `layout` in data/works.js.
export default function Gallery() {
  return (
    <div className={styles.gallery}>
      {kinds.map((kind, k) => (
        <div key={kind.id} className={styles.group}>
          <h3 className={styles.groupLabel} data-text>
            <span className={styles.number}>1.{k + 1}</span>
            <span>{kind.label}</span>
          </h3>

          <div className={styles.rows}>
            {layout[kind.id].map((row, r) => (
              <div key={r} className={styles.row}>
                {row.items.map((item) => {
                  const project = projectBySlug[item.slug];
                  if (!project) {
                    throw new Error(
                      `Gallery: no project with slug "${item.slug}" in data/works.js`,
                    );
                  }
                  return (
                    <Plate
                      key={item.slug}
                      project={project}
                      col={item.col}
                      colSm={item.colSm}
                      drop={item.drop}
                      caption={item.caption}
                      preload={k === 0 && r === 0}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
