import { createProject } from "@/lib/project-actions";
import ProjectForm from "../project-form";

export default function CreateProjectPage() {
  return (
    <>
      <h2 className="mb-6 text-2xl font-bold">Create project</h2>
      <ProjectForm action={createProject} submitLabel="Create project" />
    </>
  );
}
