import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import ProjectCard from "@/components/ProjectCard";
import DeleteProjectButton from "@/app/projects/delete-project-button";
import { requireOwnerSession } from "@/lib/owner-session";
import { deleteProject } from "@/lib/project-actions";
import { getProjects } from "@/lib/projects-db";

export const metadata: Metadata = {
  title: "Manage projects",
  description: "Manage the projects shown in Leonardo Salvatierra’s portfolio.",
};

async function ProjectManagement() {
  await requireOwnerSession();
  const projects = getProjects();

  return (
    <>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <Link href="/dashboard" className="text-blue-800 underline">Dashboard</Link>
          <h1 className="mt-2 text-3xl font-bold">Manage projects</h1>
        </div>
        <Link href="/dashboard/projects/new" className="rounded bg-blue-800 px-4 py-2 font-semibold text-white">
          Create project
        </Link>
      </div>

      {projects.length === 0 ? <p>No projects yet.</p> : (
        <ul className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <li key={project.id}>
              <ProjectCard {...project} />
              <div className="mt-2 flex flex-wrap items-center gap-4">
                <Link
                  href={`/dashboard/projects/${project.id}/edit`}
                  aria-label={`Edit ${project.title}`}
                  className="text-blue-800 underline"
                >
                  Edit
                </Link>
                <DeleteProjectButton
                  title={project.title}
                  action={deleteProject.bind(null, project.id)}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export default function ManageProjectsPage() {
  return (
    <Suspense fallback={<p role="status">Loading projects…</p>}>
      <ProjectManagement />
    </Suspense>
  );
}
