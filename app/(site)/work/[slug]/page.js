import { notFound } from "next/navigation";
import { projects, projectBySlug } from "@/data/works";
import ProjectGallery from "@/components/ProjectGallery";
import ImagesOnlyToggle from "@/components/ImagesOnlyToggle";

// Build one static page per project. (With Cache Components on, unknown slugs
// are handled at request time, so the page calls notFound() for them.)
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projectBySlug[slug];
  return project ? { title: project.title } : {};
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = projectBySlug[slug];
  if (!project) notFound();

  return (
    <>
      <ProjectGallery project={project} />
      <ImagesOnlyToggle count={project.images.length} />
    </>
  );
}
