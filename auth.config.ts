import type { NextAuthConfig } from "next-auth";
import Resend from "next-auth/providers/resend";
import { isEmailAllowed } from "@/lib/auth/allowlist";

// Edge-safe config — no Prisma, no DB calls, no Node.js-only modules.
// Used directly by middleware. Spread into the full auth.ts config.
export default {
  providers: [
    Resend({
      apiKey: process.env.AUTH_RESEND_KEY,
      from: "Castler HR Agent <onboarding@resend.dev>",
    }),
  ],
  pages: {
    signIn: "/login",
    verifyRequest: "/login/check-email",
    error: "/login",
  },
  callbacks: {
    signIn({ user, account, email: emailParams }) {
      console.log("[AUTH] signIn attempt — email:", user?.email, "provider:", account?.provider, "verificationRequest:", !!emailParams?.verificationRequest);
      // Allow the verification email to be sent regardless of allowlist
      if (emailParams?.verificationRequest) {
        return true;
      }
      // Block sign-in if the email is not on the allowlist
      if (!user?.email) {
        console.error("[AUTH] signIn blocked — no email on user object");
        return false;
      }
      const { allowed, role } = isEmailAllowed(user.email);
      if (!allowed) {
        console.warn("[AUTH] signIn blocked — not in allowlist:", user.email);
        return false;
      }
      console.log("[AUTH] signIn allowed:", user.email, "role:", role);
      return true;
    },
  },
} satisfies NextAuthConfig;
