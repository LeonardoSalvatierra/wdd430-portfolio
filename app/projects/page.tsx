import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import ProjectCard from "@/components/ProjectCard";
import { getProjects } from "@/lib/projects-db";
import { getSignedInOwner } from "@/lib/owner-session";

export const metadata: Metadata = {
  title: "Projects",
  description: "Browse Leonardo Salvatierra’s open-source and coursework projects.",
};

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
            <Link
              href={`/projects/${project.id}`}
              aria-label={`View details for ${project.title}`}
              className="text-blue-800 underline"
            >
              View details
            </Link>
          </div>
        </li>
      ))}
    </ul>
  );
}

async function CreateProjectControl() {
  const owner = await getSignedInOwner();

  if (owner) {
    return (
      <Link
        href="/dashboard/projects/new"
        className="rounded bg-blue-800 px-4 py-2 font-semibold text-white"
      >
        Create project
      </Link>
    );
  }

  return (
    <div className="grid gap-2 text-sm">
      <button
        type="button"
        disabled
        className="w-fit cursor-not-allowed rounded bg-slate-200 px-4 py-2 font-semibold text-slate-600"
      >
        Create project
      </button>
      <p>
        <Link href="/login" className="font-semibold text-blue-800 underline">
          Sign in
        </Link>{" "}
        to create a project.
      </p>
    </div>
  );
}

export default function ProjectsPage() {
  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-2xl font-bold">Projects Overview</h2>
        <Suspense fallback={null}>
          <CreateProjectControl />
        </Suspense>
      </div>
      <Suspense fallback={<p role="status">Loading projects.</p>}>
        <ProjectsOverview />
      </Suspense>
    </>
  );
}
