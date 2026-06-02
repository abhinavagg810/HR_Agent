import { getCurrentUser } from '@/lib/auth/get-current-user';

export default async function DraftDetailPage({ params }: { params: Promise<{ id: string }> }) {
  await getCurrentUser();
  const { id } = await params;
  return (
    <div className="flex-1 overflow-auto p-6 space-y-4">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Draft</h1>
        <p className="text-xs text-muted-foreground font-mono mt-0.5">ID: {id}</p>
      </div>
      <div className="rounded-lg border border-border border-dashed p-16 text-center">
        <p className="text-sm text-muted-foreground">Draft review screen coming soon.</p>
      </div>
    </div>
  );
}
