"use client";

import { useId, useRef } from "react";
import { useFormStatus } from "react-dom";

function ConfirmDeleteButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded bg-red-800 px-4 py-2 font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-800 disabled:opacity-60"
    >
      {pending ? "Deleting…" : "Delete project"}
    </button>
  );
}

export default function DeleteProjectButton({
  title,
  action,
}: {
  title: string;
  action: () => Promise<void>;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descriptionId = useId();

  return (
    <>
      <button
        type="button"
        aria-label={`Delete ${title}`}
        onClick={() => dialog.current?.showModal()}
        className="text-red-800 underline"
      >
        Delete
      </button>
      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        className="m-auto w-[calc(100%-2rem)] max-w-md rounded-lg border border-slate-300 bg-white p-6 text-slate-900 shadow-xl backdrop:bg-slate-950/50"
      >
        <h3 id={titleId} className="text-xl font-bold">Delete project?</h3>
        <p id={descriptionId} className="mt-2">Permanently delete “{title}”?</p>
        <form action={action} className="mt-5 flex flex-wrap justify-end gap-3">
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="rounded border border-slate-400 px-4 py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
          >
            Cancel
          </button>
          <ConfirmDeleteButton />
        </form>
      </dialog>
    </>
  );
}
