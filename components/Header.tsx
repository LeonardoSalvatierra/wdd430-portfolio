import { Suspense } from "react";
import { getSignedInOwner } from "@/lib/owner-session";
import NavLinks from "./NavLinks";

async function SessionNavLinks() {
  const owner = await getSignedInOwner();
  return <NavLinks signedIn={Boolean(owner)} />;
}

export default function Header() {
  return (
    <header className="bg-blue-900 text-white">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-5"
      >
        <p className="text-xl font-bold">Leonardo Salvatierra</p>

        <Suspense fallback={null}>
          <SessionNavLinks />
        </Suspense>
      </nav>
    </header>
  );
}
