"use server";

import { revalidatePath } from "next/cache";
import { notFound, redirect } from "next/navigation";
import { z } from "zod";
import { insertProject, removeProject, saveProject } from "@/lib/projects-db";

const projectFormSchema = z.object({
  title: z.string().trim().min(3, "Title must be at least 3 characters."),
  description: z.string().trim().min(20, "Description must be at least 20 characters."),
  technologies: z.string()
    .transform((value) => value.split(",").map((item) => item.trim()).filter(Boolean))
    .refine((items) => items.length > 0, "Add at least one technology."),
  type: z.enum(["opensource", "school"], { error: "Choose a project category." }),
  yearCompleted: z.string().trim()
    .regex(/^\d{4}$/, "Enter a four-digit year.")
    .transform(Number)
    .refine((year) => year >= 2000 && year <= new Date().getFullYear(), {
      message: "Enter a year between 2000 and the current year.",
    }),
});

type Fields = Record<keyof z.input<typeof projectFormSchema>, string>;

export type ProjectFormState = {
  values: Fields;
  errors?: Partial<Record<keyof Fields, string[]>>;
  message?: string;
};

function fieldValue(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}

async function submitProject(formData: FormData, id?: number): Promise<ProjectFormState> {
  const values: Fields = {
    title: fieldValue(formData, "title"),
    description: fieldValue(formData, "description"),
    technologies: fieldValue(formData, "technologies"),
    type: fieldValue(formData, "type"),
    yearCompleted: fieldValue(formData, "yearCompleted"),
  };
  const parsed = projectFormSchema.safeParse(values);
  if (!parsed.success) {
    return { values, errors: z.flattenError(parsed.error).fieldErrors };
  }

  let saved = true;
  try {
    if (id === undefined) insertProject(parsed.data);
    else saved = saveProject(id, parsed.data);
  } catch (error) {
    console.error("Failed to save project", error);
    return { values, message: "Could not save the project. Please try again." };
  }

  if (!saved) notFound();
  revalidatePath("/projects", "layout");
  redirect("/projects");
}

export async function createProject(_previous: ProjectFormState, formData: FormData) {
  return submitProject(formData);
}

export async function updateProject(id: number, _previous: ProjectFormState, formData: FormData) {
  if (!Number.isSafeInteger(id) || id < 1) notFound();
  return submitProject(formData, id);
}

export async function deleteProject(id: number) {
  if (!Number.isSafeInteger(id) || id < 1) notFound();

  let removed: boolean;
  try {
    removed = removeProject(id);
  } catch (error) {
    console.error("Failed to delete project", error);
    throw new Error("Could not delete the project. Please try again.");
  }

  if (!removed) notFound();
  revalidatePath("/projects", "layout");
  redirect("/projects");
}
