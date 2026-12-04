import Link from "next/link";
import { projects, kindLabel, detailsOf } from "@/data/works";
import { composeRows } from "@/lib/compose";
import Plate from "./Plate";
import Row from "./Row";
import SubHeading from "./SubHeading";
import styles from "./ProjectGallery.module.css";

// One project's photographs, laid out automatically, with links to its neighbours.
export default function ProjectGallery({ project }) {
  const rows = composeRows(project.images);
  const meta = [kindLabel(project.kind), detailsOf(project), project.year]
    .filter(Boolean)
    .join(" · ");

  const i = projects.indexOf(project);
  const prev = projects[i - 1];
  const next = projects[i + 1];

  return (
    <article aria-labelledby={`${project.slug}-title`}>
      <SubHeading number={project.no} id={`${project.slug}-title`}>
        <em>{project.title}</em>
        {meta && (
          <>
            <br />
            <span className={styles.meta}>{meta}</span>
          </>
        )}
      </SubHeading>

      {rows.map((row, r) => (
        <Row key={r}>
          {row.map((item) => (
            <Plate
              key={item.number}
              image={item.image}
              number={item.number}
              text={item.image.caption}
              alt={item.image.alt ?? `${project.title}, image ${item.number}`}
              col={item.col}
              colSm={item.colSm}
              drop={item.drop}
            />
          ))}
        </Row>
      ))}

      <nav className={styles.pager} aria-label="Other projects" data-text>
        {prev ? <Link href={`/work/${prev.slug}`}>← {prev.title}</Link> : <span />}
        {next && <Link href={`/work/${next.slug}`}>{next.title} →</Link>}
      </nav>
    </article>
  );
}
