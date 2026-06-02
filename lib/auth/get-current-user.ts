import { auth } from "@/auth";
import { redirect } from "next/navigation";

export type CurrentUser = {
  id: string;
  email: string;
  name?: string | null;
  role: string;
};

const ROLE_RANK: Record<string, number> = {
  HR_ADMIN: 3,
  HR_USER: 2,
  HR_VIEWER: 1,
};

export async function getCurrentUser(): Promise<CurrentUser> {
  const session = await auth();
  if (!session?.user?.email) {
    redirect("/login");
  }
  return {
    id: session.user.id,
    email: session.user.email,
    name: session.user.name,
    role: session.user.role ?? "HR_USER",
  };
}

export async function requireRole(minimumRole: string): Promise<CurrentUser> {
  const user = await getCurrentUser();
  const userRank = ROLE_RANK[user.role] ?? 0;
  const requiredRank = ROLE_RANK[minimumRole] ?? 0;
  if (userRank < requiredRank) {
    redirect("/");
  }
  return user;
}
