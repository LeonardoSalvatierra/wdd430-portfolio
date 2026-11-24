import { Suspense } from "react";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { updateProject } from "@/lib/project-actions";
import { getProjectById } from "@/lib/projects-db";
import ProjectForm from "../../project-form";

async function EditProject({ params }: { params: Promise<{ id: string }> }) {
  await connection();
  const { id } = await params;
  const projectId = Number(id);
  if (!/^\d+$/.test(id) || !Number.isSafeInteger(projectId) || projectId < 1) notFound();

  const project = getProjectById(projectId);
  if (!project) notFound();

  return (
    <>
      <h2 className="mb-6 text-2xl font-bold">Edit project</h2>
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

export default function EditProjectPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<p role="status">Loading project.</p>}>
      <EditProject params={params} />
    </Suspense>
  );
}
