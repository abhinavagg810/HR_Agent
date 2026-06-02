import { getCurrentUser } from '@/lib/auth/get-current-user';
import { EmployeesTable } from '@/components/employees-table';

export default async function EmployeesPage() {
  await getCurrentUser();

  return (
    <div className="flex-1 overflow-auto p-6 space-y-4">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Employees</h1>
      </div>
      <EmployeesTable />
    </div>
  );
}
