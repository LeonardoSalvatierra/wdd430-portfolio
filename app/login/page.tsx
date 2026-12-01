import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { getSignedInOwner } from "@/lib/owner-session";
import LoginForm from "./login-form";

export const metadata: Metadata = {
  title: "Sign in",
  robots: { index: false, follow: false },
};

async function LoginContent() {
  const owner = await getSignedInOwner();

  if (owner) redirect("/dashboard");

  return (
    <section className="mx-auto my-10 w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <h1 className="text-2xl font-bold">Sign in</h1>
      <LoginForm />
    </section>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<p>Checking session…</p>}>
      <LoginContent />
    </Suspense>
  );
}
