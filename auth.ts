import NextAuth, { DefaultSession } from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/lib/prisma";
import { logAudit, AUDIT_ACTIONS } from "@/lib/audit";
import authConfig from "./auth.config";

declare module "next-auth" {
  interface User {
    role?: string;
    isActive?: boolean;
  }
  interface Session {
    user: {
      id: string;
      role: string;
    } & DefaultSession["user"];
  }
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  adapter: PrismaAdapter(prisma),
  session: {
    strategy: "database",
    maxAge: 8 * 60 * 60,    // 8 hours absolute
    updateAge: 2 * 60 * 60, // refresh every 2 hours idle
  },
  callbacks: {
    // Preserve the edge-safe signIn callback from authConfig
    ...(authConfig.callbacks ?? {}),
    // Attach role + id from DB user to the session object
    async session({ session, user }) {
      if (session.user) {
        session.user.id = user.id;
        session.user.role = (user as { role?: string }).role ?? "HR_USER";
      }
      return session;
    },
  },
  events: {
    async signIn({ user }) {
      if (user?.email) {
        await logAudit({
          userId: user.id ?? undefined,
          userEmail: user.email,
          action: AUDIT_ACTIONS.USER_LOGIN,
        });
      }
    },
  },
});
