import { Upload } from 'lucide-react';
import { getCurrentUser } from '@/lib/auth/get-current-user';

export default async function TemplatesPage() {
  await getCurrentUser();
  return (
    <div className="flex-1 overflow-auto p-6 space-y-4">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Templates</h1>
        <p className="text-sm text-muted-foreground mt-1">Manage letter templates</p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <button className="rounded-lg border-2 border-dashed border-border hover:border-primary hover:bg-muted/30 transition-colors p-8 flex flex-col items-center gap-3 text-muted-foreground hover:text-foreground">
          <Upload size={24} />
          <span className="text-sm font-medium">Upload template</span>
          <span className="text-xs text-muted-foreground">PDF, DOCX, or TXT</span>
        </button>
      </div>
    </div>
  );
}
