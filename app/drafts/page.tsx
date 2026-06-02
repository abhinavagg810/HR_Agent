import { getCurrentUser } from '@/lib/auth/get-current-user';

export default async function DraftsPage() {
  await getCurrentUser();
  return (
    <div className="flex-1 overflow-auto p-6 space-y-4">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Drafts</h1>
        <p className="text-sm text-muted-foreground mt-1">Generated letters and documents</p>
      </div>

      <div className="rounded-lg border border-border overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted/50">
            <tr>
              {['Employee', 'Letter Type', 'Version', 'Generated At', 'Status'].map((col) => (
                <th key={col} className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wide">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={5} className="px-4 py-16 text-center text-sm text-muted-foreground">
                No drafts yet. Generate your first letter from a template.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
