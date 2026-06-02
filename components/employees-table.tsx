'use client';

import { useRef, useState } from 'react';
import { UserPlus, Upload, Loader2 } from 'lucide-react';

export type Employee = {
  name: string;
  designation: string;
  department: string;
  ctc: string;
  joiningDate: string;
  status: string;
};

function pick(row: Record<string, unknown>, ...keys: string[]): string {
  for (const k of keys) {
    const found = Object.keys(row).find((rk) => rk.trim().toLowerCase() === k.toLowerCase());
    if (found && row[found] != null && row[found] !== '') return String(row[found]).trim();
  }
  return '—';
}

export function EmployeesTable() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    setLoading(true);
    try {
      const buffer = await file.arrayBuffer();
      const XLSX = await import('xlsx');
      const workbook = XLSX.read(new Uint8Array(buffer), { type: 'array', cellDates: true });
      const sheet = workbook.Sheets[workbook.SheetNames[0]];
      const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(sheet, { defval: '' });
      if (rows.length === 0) {
        setError('No rows found. Make sure the first sheet has headers and data.');
        return;
      }
      setEmployees(rows.map((row) => ({
        name: pick(row, 'name', 'employee name', 'full name', 'employee'),
        designation: pick(row, 'designation', 'title', 'position', 'role', 'job title'),
        department: pick(row, 'department', 'dept', 'team', 'division'),
        ctc: pick(row, 'ctc', 'salary', 'annual ctc', 'annual salary', 'package', 'compensation'),
        joiningDate: pick(row, 'joining date', 'joiningdate', 'date of joining', 'doj', 'start date', 'joining'),
        status: pick(row, 'status', 'employment status', 'emp status') || 'Active',
      })));
    } catch (err) {
      console.error('Excel parse error:', err);
      setError('Failed to read the file. Make sure it is a valid .xlsx, .xls, or .csv file.');
    } finally {
      setLoading(false);
      e.target.value = '';
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {employees.length > 0
            ? `${employees.length} employee${employees.length !== 1 ? 's' : ''} loaded`
            : 'Manage your team members'}
        </p>
        <div className="flex gap-2">
          <input ref={fileInputRef} type="file" accept=".xlsx,.xls,.csv" className="hidden" onChange={handleFileChange} />
          <button
            onClick={() => fileInputRef.current?.click()}
            disabled={loading}
            className="inline-flex items-center gap-2 px-3 py-1.5 text-sm rounded-md border border-border bg-background hover:bg-muted transition-colors disabled:opacity-50"
          >
            {loading ? <Loader2 size={14} className="animate-spin" /> : <Upload size={14} />}
            {loading ? 'Parsing...' : 'Upload Excel'}
          </button>
          <button className="inline-flex items-center gap-2 px-3 py-1.5 text-sm rounded-md bg-primary text-primary-foreground hover:bg-primary/90 transition-colors">
            <UserPlus size={14} />
            Add employee
          </button>
        </div>
      </div>

      {error && (
        <div className="rounded-md border border-destructive/40 bg-destructive/5 px-4 py-3 text-sm text-destructive">
          {error}
        </div>
      )}

      <div className="rounded-lg border border-border overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted/50">
            <tr>
              {['Name', 'Designation', 'Department', 'CTC', 'Joining Date', 'Status'].map((col) => (
                <th key={col} className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wide">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {employees.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-16 text-center text-sm text-muted-foreground">
                  No employees yet. Upload an Excel file or add an employee manually.
                </td>
              </tr>
            ) : (
              employees.map((emp, i) => (
                <tr key={i} className="hover:bg-muted/30 cursor-pointer transition-colors">
                  <td className="px-4 py-3 font-medium text-foreground">{emp.name}</td>
                  <td className="px-4 py-3 text-muted-foreground">{emp.designation}</td>
                  <td className="px-4 py-3 text-muted-foreground">{emp.department}</td>
                  <td className="px-4 py-3 text-muted-foreground">{emp.ctc}</td>
                  <td className="px-4 py-3 text-muted-foreground">{emp.joiningDate}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                      emp.status.toLowerCase() === 'active'
                        ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                        : emp.status.toLowerCase() === 'inactive'
                        ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                        : 'bg-muted text-muted-foreground'
                    }`}>
                      {emp.status}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
