import type { NextAuthConfig } from "next-auth";

export const authConfig = {
  pages: {
    signIn: "/login",
  },
  callbacks: {
    authorized({ auth, request }) {
      const path = request.nextUrl.pathname;
      const isDashboard =
        path === "/dashboard" || path.startsWith("/dashboard/");

      if (isDashboard) {
        const ownerEmail = process.env.PORTFOLIO_OWNER_EMAIL?.toLowerCase();
        return Boolean(ownerEmail && auth?.user?.email?.toLowerCase() === ownerEmail);
      }

      return true;
    },
  },
  providers: [],
} satisfies NextAuthConfig;
