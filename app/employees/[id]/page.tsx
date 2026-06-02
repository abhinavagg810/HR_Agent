import { getCurrentUser } from '@/lib/auth/get-current-user';

export default async function EmployeeDetailPage({ params }: { params: Promise<{ id: string }> }) {
  await getCurrentUser();
  const { id } = await params;
  const tabs = ['Overview', 'Documents', 'Salary', 'Activity'];

  return (
    <div className="flex-1 overflow-auto p-6 space-y-4">
      <div className="flex items-center gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Employee</h1>
          <p className="text-xs text-muted-foreground font-mono mt-0.5">ID: {id}</p>
        </div>
        <span className="px-2 py-0.5 text-xs rounded-full bg-muted text-muted-foreground border border-border">
          Active
        </span>
      </div>

      {/* Tabs */}
      <div className="border-b border-border">
        <div className="flex gap-0">
          {tabs.map((tab, i) => (
            <button
              key={tab}
              className={`px-4 py-2 text-sm border-b-2 transition-colors ${
                i === 0
                  ? 'border-primary text-foreground font-medium'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Empty state */}
      <div className="rounded-lg border border-border border-dashed p-12 text-center">
        <p className="text-sm text-muted-foreground">No overview data yet.</p>
      </div>
    </div>
  );
}
