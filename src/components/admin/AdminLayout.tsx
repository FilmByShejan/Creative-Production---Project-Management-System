import { Outlet } from 'react-router-dom';
import { AdminSidebar } from '@/components/admin/AdminSidebar';

export function AdminLayout() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background md:flex-row">
      <AdminSidebar />
      <main className="min-w-0 flex-1 p-6 md:p-10">
        <div className="mx-auto max-w-6xl space-y-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
