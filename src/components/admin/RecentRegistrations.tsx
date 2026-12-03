import { Link } from 'react-router-dom';
import { RoleBadge } from '@/components/account/AccountBadges';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { useAdminUsers } from '@/hooks/useAdminData';
import { formatDate } from '@/lib/format';

const RECENT_REGISTRATIONS_LIMIT = 5;

export function RecentRegistrations() {
  const { data, error, isPending, refetch } = useAdminUsers({
    search: '',
    role: 'all',
    sort: 'newest',
    page: 1,
    pageSize: RECENT_REGISTRATIONS_LIMIT,
  });

  return (
    <Card className="border-border bg-card">
      <CardHeader className="flex flex-row items-start justify-between gap-4 space-y-0">
        <div className="space-y-1.5">
          <CardTitle>Recent registrations</CardTitle>
          <CardDescription>Newest accounts first</CardDescription>
        </div>
        <Button variant="ghost" size="sm" asChild>
          <Link to="/admin/users">View all</Link>
        </Button>
      </CardHeader>
      <CardContent>
        {error ? (
          <div className="flex flex-col items-start gap-3">
            <Alert variant="destructive">
              <AlertDescription>We could not load recent registrations.</AlertDescription>
            </Alert>
            <Button variant="outline" size="sm" onClick={() => void refetch()}>
              Try again
            </Button>
          </div>
        ) : isPending ? (
          <div className="space-y-4">
            {Array.from({ length: RECENT_REGISTRATIONS_LIMIT }, (_, index) => (
              <Skeleton key={index} className="h-12 w-full" />
            ))}
          </div>
        ) : data?.rows.length ? (
          <ul className="divide-y divide-border">
            {data.rows.map((user) => (
              <li key={user.id} className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{user.full_name || 'Unnamed user'}</p>
                  <p className="truncate text-xs text-muted-foreground">{user.email}</p>
                </div>
                <div className="flex items-center gap-3">
                  <RoleBadge role={user.role} />
                  <time dateTime={user.created_at} className="whitespace-nowrap text-xs text-muted-foreground">
                    {formatDate(user.created_at)}
                  </time>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="py-6 text-center text-sm text-muted-foreground">No registrations yet.</p>
        )}
      </CardContent>
    </Card>
  );
}
