import Link from "next/link";
import type { ReactNode } from "react";

export default function ProjectsLayout({ children }: { children: ReactNode }) {
  return (
    <main id="main-content" className="mx-auto w-full max-w-5xl flex-1 px-6 py-12">
      <h1 className="mb-4 text-4xl font-bold">Projects</h1>

      <nav aria-label="Projects navigation" className="mb-8 flex flex-wrap gap-4">
        <Link href="/projects" className="text-blue-800 underline">Overview</Link>
        <Link href="/projects/opensource" className="text-blue-800 underline">Open Source</Link>
        <Link href="/projects/school" className="text-blue-800 underline">School</Link>
        <Link href="/projects/settings" className="text-blue-800 underline">Settings</Link>
      </nav>

      {children}
    </main>
  );
}