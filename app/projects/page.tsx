import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import ProjectCard from "@/components/ProjectCard";
import DeleteProjectButton from "./delete-project-button";
import { deleteProject } from "@/lib/project-actions";
import { getProjects } from "@/lib/projects-db";

async function ProjectsOverview() {
  await connection();
  const projects = getProjects();

  if (projects.length === 0) return <p>No projects found.</p>;

  return (
    <ul className="grid gap-6 md:grid-cols-2">
      {projects.map((project) => (
        <li key={project.id}>
          <ProjectCard {...project} />
          <div className="mt-2 flex items-center gap-4">
            {project.yearCompleted && <p className="text-sm">Completed in {project.yearCompleted}</p>}
            <Link href={`/projects/${project.id}/edit`} aria-label={`Edit ${project.title}`}
              className="text-blue-800 underline">Edit</Link>
            <DeleteProjectButton title={project.title} action={deleteProject.bind(null, project.id)} />
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function ProjectsPage() {
  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-2xl font-bold">Projects Overview</h2>
        <Link href="/projects/create" className="rounded bg-blue-800 px-4 py-2 font-semibold text-white">
          Create project
        </Link>
      </div>
      <Suspense fallback={<p role="status">Loading projects.</p>}>
        <ProjectsOverview />
      </Suspense>
    </>
  );
}
