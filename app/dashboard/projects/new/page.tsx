import Link from "next/link";
import { Suspense } from "react";
import ProjectForm from "@/app/projects/project-form";
import { requireOwnerSession } from "@/lib/owner-session";
import { createProject } from "@/lib/project-actions";

async function CreateProjectContent() {
  await requireOwnerSession();

  return (
    <>
      <Link href="/dashboard/projects" className="text-blue-800 underline">Manage projects</Link>
      <h1 className="mb-6 mt-2 text-2xl font-bold">Create project</h1>
      <ProjectForm action={createProject} submitLabel="Create project" />
    </>
  );
}

export default function CreateProjectPage() {
  return (
    <Suspense fallback={<p role="status">Checking session…</p>}>
      <CreateProjectContent />
    </Suspense>
  );
}
