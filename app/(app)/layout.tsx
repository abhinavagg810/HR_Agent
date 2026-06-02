import { SidebarNav } from "@/components/sidebar-nav";
import { CommandBar } from "@/components/command-bar";
import { auth } from "@/auth";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  const user = session?.user
    ? {
        id: session.user.id,
        name: session.user.name,
        email: session.user.email,
        role: session.user.role,
      }
    : undefined;

  return (
    <div className="h-full flex overflow-hidden">
      <SidebarNav user={user} />
      <CommandBar userId={user?.id}>{children}</CommandBar>
    </div>
  );
}
