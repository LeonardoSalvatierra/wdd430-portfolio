import Link from "next/link";
import { Suspense } from "react";
import { signOut } from "@/auth";
import { requireOwnerSession } from "@/lib/owner-session";

async function DashboardContent() {
  const owner = await requireOwnerSession();

  return (
    <section className="mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-bold">Project dashboard</h1>
      <p className="mt-2 text-slate-700">Signed in as {owner.email}.</p>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <Link href="/dashboard/projects" className="rounded bg-blue-900 px-4 py-2 font-semibold text-white hover:bg-blue-800">
          Manage projects
        </Link>
        <form action={async () => {
          "use server";
          await signOut({ redirectTo: "/" });
        }}>
          <button type="submit" className="rounded border border-slate-500 px-4 py-2 font-semibold hover:bg-slate-100">
            Sign out
          </button>
        </form>
      </div>
    </section>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<p role="status">Loading dashboard…</p>}>
      <DashboardContent />
    </Suspense>
  );
}
