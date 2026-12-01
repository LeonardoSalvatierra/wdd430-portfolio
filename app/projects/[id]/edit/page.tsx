import { redirect } from "next/navigation";
import { Suspense } from "react";

type Props = { params: Promise<{ id: string }> };

async function EditProjectRedirect({ params }: Props) {
  const { id } = await params;
  return redirect(`/dashboard/projects/${encodeURIComponent(id)}/edit`);
}

export default function LegacyEditProjectPage({ params }: Props) {
  return (
    <Suspense fallback={<p role="status">Opening project editor…</p>}>
      <EditProjectRedirect params={params} />
    </Suspense>
  );
}
