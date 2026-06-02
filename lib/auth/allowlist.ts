export type UserRole = "HR_ADMIN" | "HR_USER" | "HR_VIEWER";

export const ALLOWLIST: { email: string; role: UserRole; name: string }[] = [
  { email: "abhinav@castler.com", role: "HR_ADMIN", name: "Abhinav Aggarwal" },
  { email: "rohit@castler.com", role: "HR_ADMIN", name: "Rohit" },
];

export function isEmailAllowed(email: string): {
  allowed: boolean;
  role: UserRole | null;
  name: string | null;
} {
  const entry = ALLOWLIST.find(
    (e) => e.email.toLowerCase() === email.toLowerCase()
  );
  if (!entry) return { allowed: false, role: null, name: null };
  return { allowed: true, role: entry.role, name: entry.name };
}
