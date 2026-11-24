import { Suspense } from "react";
import NavLinks from "./NavLinks";

export default function Header() {
  return (
    <header className="bg-blue-900 text-white">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-5"
      >
        <p className="text-xl font-bold">Leonardo Salvatierra</p>

        <Suspense>
          <NavLinks />
        </Suspense>
      </nav>
    </header>
  );
}