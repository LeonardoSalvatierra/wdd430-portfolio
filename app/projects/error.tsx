"use client";

import Link from "next/link";

export default function ProjectsError({ reset }: { reset: () => void }) {
  return (
    <>
      <h2 className="mb-3 text-2xl font-bold">Something went wrong</h2>
      <p className="mb-4">There was an unexpected error. Please try again.</p>
      <div className="flex flex-wrap gap-4">
        <button type="button" onClick={reset} className="rounded bg-blue-800 px-4 py-2 text-white">
          Try again
        </button>
        <Link href="/projects" className="px-4 py-2 text-blue-800 underline">Back to projects</Link>
      </div>
    </>
  );
}
