"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/projects", label: "Projects" },
];

export default function NavLinks({ signedIn }: { signedIn: boolean }) {
  const pathname = usePathname();
  const accountLink = signedIn
    ? { href: "/dashboard", label: "Dashboard" }
    : { href: "/login", label: "Sign in" };
  const visibleLinks = [...links, accountLink];

  return (
    <ul className="flex flex-wrap gap-4 sm:gap-6">
      {visibleLinks.map(({ href, label }) => {
        const isCurrentPage = pathname === href;
        const isActive =
          isCurrentPage ||
          (href === "/projects" && pathname.startsWith("/projects/")) ||
          (href === "/dashboard" && pathname.startsWith("/dashboard/"));

        return (
          <li key={href}>
            <Link
              href={href}
              aria-current={isCurrentPage ? "page" : undefined}
              className={`rounded hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 ${
                isActive ? "font-bold underline underline-offset-4" : ""
              }`}
            >
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
