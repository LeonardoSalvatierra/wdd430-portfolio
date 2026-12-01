import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Dashboard",
  robots: { index: false, follow: false },
};

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <main id="main-content" className="mx-auto w-full max-w-5xl flex-1 px-6 py-12">
      {children}
    </main>
  );
}
