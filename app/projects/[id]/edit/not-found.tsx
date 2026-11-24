import Link from "next/link";

export default function ProjectNotFound() {
  return (
    <>
      <h2 className="mb-3 text-2xl font-bold">Project not found</h2>
      <p className="mb-4">This project could not be found.</p>
      <Link href="/projects" className="text-blue-800 underline">Back to projects</Link>
    </>
  );
}
