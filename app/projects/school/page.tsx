import ProjectsFromApi from "@/components/ProjectsFromApi";

export default function SchoolProjectsPage() {
  return (
    <>
      <h2 className="mb-6 text-2xl font-bold">School Projects</h2>
      <ProjectsFromApi endpoint="/api/projects?type=school" />
    </>
  );
}