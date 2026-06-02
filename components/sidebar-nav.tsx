'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Users, FileText, FileEdit, History, LogOut } from 'lucide-react';
import { signOut } from 'next-auth/react';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/employees', label: 'Employees', icon: Users },
  { href: '/templates', label: 'Templates', icon: FileText },
  { href: '/drafts', label: 'Drafts', icon: FileEdit },
  { href: '/activity', label: 'Activity', icon: History },
];

const ROLE_LABELS: Record<string, string> = {
  HR_ADMIN: 'HR Admin',
  HR_USER: 'HR User',
  HR_VIEWER: 'HR Viewer',
};

type User = {
  name?: string | null;
  email?: string | null;
  role?: string;
};

export function SidebarNav({ user }: { user?: User }) {
  const pathname = usePathname();

  return (
    <aside className="w-[220px] shrink-0 flex flex-col border-r border-border bg-muted/40 h-full">
      {/* Brand */}
      <div className="px-4 py-4 border-b border-border">
        <span className="text-sm font-semibold tracking-tight text-foreground">Castler HR</span>
      </div>

      {/* Nav links */}
      <nav className="flex-1 px-2 py-3 space-y-0.5">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = href === '/' ? pathname === '/' : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors',
                active
                  ? 'bg-accent text-accent-foreground font-medium'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              )}
            >
              <Icon size={16} />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* User section */}
      {user && (
        <div className="border-t border-border px-3 py-3 space-y-2">
          <div className="px-1 space-y-0.5">
            <p className="text-xs font-medium text-foreground truncate">
              {user.name ?? user.email}
            </p>
            <p className="text-xs text-muted-foreground truncate">{user.email}</p>
            {user.role && (
              <span className="inline-block mt-1 text-xs bg-primary/10 text-primary px-1.5 py-0.5 rounded font-medium">
                {ROLE_LABELS[user.role] ?? user.role}
              </span>
            )}
          </div>
          <button
            onClick={() => signOut({ callbackUrl: '/login' })}
            className="flex items-center gap-2 w-full px-3 py-1.5 text-xs rounded-md text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
          >
            <LogOut size={13} />
            Sign out
          </button>
        </div>
      )}
    </aside>
  );
}
