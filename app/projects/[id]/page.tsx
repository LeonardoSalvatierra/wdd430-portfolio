import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getProjectByRouteId } from "@/lib/projects-db";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const project = getProjectByRouteId(id);

  if (!project) {
    return {
      title: "Project not found",
      description: "The requested portfolio project could not be found.",
    };
  }

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      images: [{ url: "/opengraph-image.png", width: 1200, height: 630 }],
    },
  };
}

async function ProjectDetail({ params }: Props) {
  const { id } = await params;
  const project = getProjectByRouteId(id);

  if (!project) notFound();

  return (
    <article className="rounded-lg border border-slate-300 bg-white p-6 shadow-sm">
      <h2 className="text-2xl font-bold">{project.title}</h2>
      <p className="mt-3 text-slate-700">{project.description}</p>
      <p className="mt-4"><strong>Technologies:</strong> {project.technologies.join(", ")}</p>
      {project.yearCompleted && <p className="mt-2">Completed in {project.yearCompleted}</p>}
      {project.link && (
        <a href={project.link} className="mt-4 inline-block text-blue-800 underline">
          Visit project
        </a>
      )}
    </article>
  );
}

export default function ProjectDetailPage({ params }: Props) {
  return (
    <Suspense fallback={<p role="status">Loading project…</p>}>
      <ProjectDetail params={params} />
    </Suspense>
  );
}
