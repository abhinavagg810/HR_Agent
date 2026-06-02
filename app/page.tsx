import Link from 'next/link';
import { Users, FileEdit, FileText, UserPlus, Upload, MessageSquare } from 'lucide-react';
import { getCurrentUser } from '@/lib/auth/get-current-user';

export default async function DashboardPage() {
  await getCurrentUser();

  return (
    <div className="flex-1 overflow-auto p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">Welcome to Castler HR Agent</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Total Employees', value: '—', icon: Users },
          { label: 'Pending Drafts', value: '—', icon: FileEdit },
          { label: 'Letters This Month', value: '—', icon: FileText },
        ].map(({ label, value, icon: Icon }) => (
          <div key={label} className="rounded-lg border border-border bg-card p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">{label}</span>
              <Icon size={16} className="text-muted-foreground" />
            </div>
            <p className="text-2xl font-semibold text-foreground">{value}</p>
          </div>
        ))}
      </div>

      {/* Get started */}
      <div className="rounded-lg border border-border bg-card p-6 space-y-4">
        <h2 className="text-base font-medium text-foreground">Get started</h2>
        <p className="text-sm text-muted-foreground">
          Add your first employee, upload a letter template, or ask the HR assistant a question.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/employees"
            className="inline-flex items-center gap-2 px-4 py-2 text-sm rounded-md bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            <UserPlus size={15} />
            Add employee
          </Link>
          <Link
            href="/templates"
            className="inline-flex items-center gap-2 px-4 py-2 text-sm rounded-md border border-border bg-background hover:bg-muted transition-colors"
          >
            <Upload size={15} />
            Upload template
          </Link>
          <button className="inline-flex items-center gap-2 px-4 py-2 text-sm rounded-md border border-border bg-background hover:bg-muted transition-colors">
            <MessageSquare size={15} />
            Open chat
          </button>
        </div>
      </div>
    </div>
  );
}
