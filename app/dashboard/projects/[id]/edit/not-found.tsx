import Link from "next/link";

export default function ProjectNotFound() {
  return (
    <>
      <h1 className="mb-3 text-2xl font-bold">Project not found</h1>
      <p className="mb-4">This project could not be found.</p>
      <Link href="/dashboard/projects" className="text-blue-800 underline">Back to management</Link>
    </>
  );
}
