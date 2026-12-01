import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { authConfig } from "./auth.config";

const loginSchema = z.object({
  email: z.string().trim().pipe(z.email()),
  password: z.string().min(1),
});

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  session: { strategy: "jwt" },
  providers: [
    Credentials({
      credentials: {
        email: { type: "email" },
        password: { type: "password" },
      },
      async authorize(credentials) {
        const login = loginSchema.safeParse(credentials);
        if (!login.success) return null;

        const ownerEmail = process.env.PORTFOLIO_OWNER_EMAIL?.toLowerCase();
        const ownerHash = process.env.PORTFOLIO_OWNER_PASSWORD_HASH;
        const { email, password } = login.data;

        if (!ownerHash || email.toLowerCase() !== ownerEmail) return null;
        if (bcrypt.truncates(password)) return null;

        const matches = await bcrypt.compare(password, ownerHash);
        return matches ? { id: "portfolio-owner", email: ownerEmail } : null;
      },
    }),
  ],
});