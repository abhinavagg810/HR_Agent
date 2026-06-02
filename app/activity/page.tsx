import { getCurrentUser } from '@/lib/auth/get-current-user';

export default async function ActivityPage() {
  await getCurrentUser();
  return (
    <div className="flex-1 overflow-auto p-6 space-y-4">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Activity</h1>
        <p className="text-sm text-muted-foreground mt-1">Recent actions and events</p>
      </div>

      <div className="rounded-lg border border-border border-dashed p-16 text-center">
        <p className="text-sm text-muted-foreground">No activity yet.</p>
      </div>
    </div>
  );
}
