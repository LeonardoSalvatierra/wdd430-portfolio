"use client";

import { useEffect, useState } from "react";
import ProjectList from "./ProjectList";
import type { Project } from "@/lib/projects-db";

export default function ProjectsFromApi({ endpoint }: { endpoint: string }) {
  const [projects, setProjects] = useState<Project[] | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProjects() {
      try {
        const response = await fetch(endpoint, { signal: controller.signal });

        if (!response.ok) {
          throw new Error(`Request failed: ${response.status}`);
        }

        const data: Project[] = await response.json();

        if (!controller.signal.aborted) {
          setProjects(data);
        }
      } catch {
        if (!controller.signal.aborted) {
          setError(true);
        }
      }
    }

    void loadProjects();

    return () => controller.abort();
  }, [endpoint]);

  if (error) return <p role="alert">Could not load projects.</p>;
  if (projects === null) return <p role="status">Loading projects…</p>;
  if (projects.length === 0) return <p>No projects found.</p>;

  return (
    <ProjectList
      projects={projects.map((project) => ({
        ...project,
        id: String(project.id),
      }))}
    />
  );
}