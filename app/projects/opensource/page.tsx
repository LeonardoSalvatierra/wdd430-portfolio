import ProjectsFromApi from "@/components/ProjectsFromApi";

export default function OpenSourceProjectsPage() {
  return (
    <>
      <h2 className="mb-6 text-2xl font-bold">Open Source Projects</h2>
      <ProjectsFromApi endpoint="/api/projects?type=opensource" />
    </>
  );
}