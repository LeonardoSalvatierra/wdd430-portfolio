import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const siteTitle = "Leonardo Salvatierra | Portfolio";
const siteDescription =
  "Web development portfolio of Leonardo Salvatierra, featuring projects and technical skills.";

export const metadata: Metadata = {
  metadataBase: new URL("https://wdd430-portfolio-weld-omega.vercel.app"),
  title: {
    default: siteTitle,
    template: "%s | Leonardo Salvatierra",
  },
  description: siteDescription,
  openGraph: {
    type: "website",
    title: siteTitle,
    description: siteDescription,
  },
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <a
          href="#main-content"
          className="sr-only rounded bg-white p-3 text-blue-900 focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50"
        >
          Skip to main content
        </a>

        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
