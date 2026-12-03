import { kinds, projectsOfKind, detailsOf, featured } from "@/data/works";
import styles from "./IndexTable.module.css";

export default function IndexTable() {
  return (
    <table className={styles.table} aria-labelledby="index-title" data-text>
      <thead>
        <tr>
          <th scope="col" className={styles.no}>
            No.
          </th>
          <th scope="col">Project</th>
          <th scope="col" className={styles.details}>
            Details
          </th>
          <th scope="col" className={styles.year}>
            Year
          </th>
        </tr>
      </thead>

      {kinds.map((kind) => (
        <tbody key={kind.id}>
          <tr className={styles.groupRow}>
            <th scope="rowgroup" colSpan={4}>
              {kind.label}
            </th>
          </tr>

          {projectsOfKind(kind.id).map((p) => (
            <tr key={p.slug} className={styles.projectRow}>
              <td className={styles.no}>{p.no}</td>
              <td>
                {featured.has(p.slug) ? (
                  <a href={`#${p.slug}`}>
                    <em>{p.title}</em>
                  </a>
                ) : (
                  <em>{p.title}</em>
                )}
              </td>
              <td className={styles.details}>
                {detailsOf(p) || <span className={styles.empty}>—</span>}
              </td>
              <td className={styles.year}>
                {p.year ?? <span className={styles.empty}>—</span>}
              </td>
            </tr>
          ))}
        </tbody>
      ))}
    </table>
  );
}
