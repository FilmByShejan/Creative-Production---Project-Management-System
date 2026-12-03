import { Link } from 'react-router-dom';
import { AdminPageHeader } from '@/components/admin/AdminPageHeader';
import { RecentRegistrations } from '@/components/admin/RecentRegistrations';
import { StatsGrid } from '@/components/admin/StatsGrid';
import { Button } from '@/components/ui/button';

export default function AdminOverview() {
  return (
    <>
      <AdminPageHeader
        title="Overview"
        description="Registration activity and account access at a glance."
        actions={
          <Button variant="outline" size="sm" asChild>
            <Link to="/studio">Open studio</Link>
          </Button>
        }
      />
      <StatsGrid />
      <RecentRegistrations />
    </>
  );
}
