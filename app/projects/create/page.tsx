import { redirect } from "next/navigation";

export default function LegacyCreateProjectPage() {
  return redirect("/dashboard/projects/new");
}
