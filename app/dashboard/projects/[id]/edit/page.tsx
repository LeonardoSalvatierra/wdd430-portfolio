import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import ProjectForm from "@/app/projects/project-form";
import { requireOwnerSession } from "@/lib/owner-session";
import { updateProject } from "@/lib/project-actions";
import { getProjectByRouteId } from "@/lib/projects-db";

type Props = { params: Promise<{ id: string }> };

async function EditProject({ params }: Props) {
  await requireOwnerSession();
  const { id } = await params;
  const project = getProjectByRouteId(id);

  if (!project) notFound();

  return (
    <>
      <Link href="/dashboard/projects" className="text-blue-800 underline">Manage projects</Link>
      <h1 className="mb-6 mt-2 text-2xl font-bold">Edit project</h1>
      <ProjectForm
        action={updateProject.bind(null, project.id)}
        submitLabel="Save changes"
        initialValues={{
          title: project.title,
          description: project.description,
          technologies: project.technologies.join(", "),
          type: project.type,
          yearCompleted: project.yearCompleted?.toString() ?? "",
        }}
      />
    </>
  );
}

export default function EditProjectPage({ params }: Props) {
  return (
    <Suspense fallback={<p role="status">Loading project…</p>}>
      <EditProject params={params} />
    </Suspense>
  );
}
