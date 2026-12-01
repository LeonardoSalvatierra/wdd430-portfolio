"use client";

import { useActionState } from "react";
import { authenticate } from "./actions";

const inputStyle =
  "min-h-11 w-full rounded-md border border-slate-500 bg-white px-3 py-2 text-base text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700";

export default function LoginForm() {
  const [message, formAction, pending] = useActionState(authenticate, undefined);

  return (
    <form action={formAction} className="mt-6 grid gap-5">
      <label className="grid gap-2 text-sm font-medium text-slate-900">
        Email
        <input
          className={inputStyle}
          name="email"
          type="email"
          autoComplete="username"
          required
        />
      </label>

      <label className="grid gap-2 text-sm font-medium text-slate-900">
        Password
        <input
          className={inputStyle}
          name="password"
          type="password"
          autoComplete="current-password"
          required
        />
      </label>

      <button
        className="min-h-11 rounded-md bg-blue-900 px-4 py-2 font-semibold text-white hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 disabled:bg-slate-600"
        type="submit"
        disabled={pending}
      >
        {pending ? "Signing in…" : "Sign in"}
      </button>

      {message && (
        <p role="alert" className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-900">
          {message}
        </p>
      )}
    </form>
  );
}