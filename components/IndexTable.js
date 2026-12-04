import { kinds, projectsOfKind, detailsOf } from "@/data/works";
import ProjectLink from "./ProjectLink";
import styles from "./IndexTable.module.css";

// All projects as a ruled catalogue, grouped by kind.
// Selecting one opens its gallery below the table.
export default function IndexTable() {
  return (
    <table className={styles.table} aria-labelledby="index-title" data-text>
      <thead>
        <tr>
          <td className={styles.arrow} />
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
            <td className={styles.arrow} />
            <th scope="rowgroup" colSpan={4}>
              {kind.label}
            </th>
          </tr>

          {projectsOfKind(kind.id).map((p) => (
            <tr key={p.slug} className={styles.projectRow}>
              <td className={styles.arrow} aria-hidden="true" />
              <td className={styles.no}>{p.no}</td>
              <td>
                <ProjectLink slug={p.slug}>
                  <em>{p.title}</em>
                </ProjectLink>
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
