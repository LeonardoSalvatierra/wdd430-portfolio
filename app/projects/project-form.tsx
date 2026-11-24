"use client";

import Link from "next/link";
import { useActionState } from "react";
import type { ProjectFormState } from "@/lib/project-actions";

type ProjectFormProps = {
  action: (state: ProjectFormState, data: FormData) => Promise<ProjectFormState>;
  initialValues?: Partial<ProjectFormState["values"]>;
  submitLabel: string;
};

const fieldClass = "w-full rounded border border-slate-400 px-3 py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800";

function FieldErrors({ name, errors }: { name: string; errors?: string[] }) {
  return (
    <div id={`${name}-error`} aria-live="polite" aria-atomic="true" className="text-sm text-red-700">
      {errors?.map((error) => <p key={error}>{error}</p>)}
    </div>
  );
}

export default function ProjectForm({ action, initialValues, submitLabel }: ProjectFormProps) {
  const [state, formAction, isPending] = useActionState(action, {
    values: { title: "", description: "", technologies: "", type: "school", yearCompleted: "", ...initialValues },
    errors: {},
  });

  return (
    <form action={formAction} className="max-w-xl space-y-5 rounded-lg border border-slate-300 bg-white p-6 text-slate-900">
      <div>
        <label htmlFor="title" className="block font-semibold">Project title</label>
        <input id="title" name="title" required className={fieldClass} defaultValue={state.values.title}
          aria-describedby="title-error" aria-invalid={Boolean(state.errors?.title)} />
        <FieldErrors name="title" errors={state.errors?.title} />
      </div>
      <div>
        <label htmlFor="description" className="block font-semibold">Description</label>
        <textarea id="description" name="description" required rows={4} className={fieldClass}
          defaultValue={state.values.description} aria-describedby="description-error"
          aria-invalid={Boolean(state.errors?.description)} />
        <FieldErrors name="description" errors={state.errors?.description} />
      </div>
      <div>
        <label htmlFor="technologies" className="block font-semibold">Technologies (comma-separated)</label>
        <input id="technologies" name="technologies" required className={fieldClass}
          defaultValue={state.values.technologies} aria-describedby="technologies-error"
          aria-invalid={Boolean(state.errors?.technologies)} />
        <FieldErrors name="technologies" errors={state.errors?.technologies} />
      </div>
      <div>
        <label htmlFor="type" className="block font-semibold">Category</label>
        <select id="type" name="type" required className={fieldClass} defaultValue={state.values.type}
          aria-describedby="type-error" aria-invalid={Boolean(state.errors?.type)}>
          <option value="school">School</option>
          <option value="opensource">Open Source</option>
        </select>
        <FieldErrors name="type" errors={state.errors?.type} />
      </div>
      <div>
        <label htmlFor="yearCompleted" className="block font-semibold">Year completed</label>
        <input id="yearCompleted" name="yearCompleted" required type="number" min={2000}
          step={1} className={fieldClass}
          defaultValue={state.values.yearCompleted} aria-describedby="yearCompleted-error"
          aria-invalid={Boolean(state.errors?.yearCompleted)} />
        <FieldErrors name="yearCompleted" errors={state.errors?.yearCompleted} />
      </div>
      <div aria-live="polite" className="text-sm text-red-700">{state.message}</div>
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={isPending}
          className="rounded bg-blue-800 px-4 py-2 font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800 disabled:opacity-60">
          {isPending ? "Saving…" : submitLabel}
        </button>
        <Link href="/projects" className="text-blue-800 underline">Cancel</Link>
      </div>
    </form>
  );
}
