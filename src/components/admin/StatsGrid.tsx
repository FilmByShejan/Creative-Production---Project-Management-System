import { ShieldCheck, UserPlus, UserRound, Users, type LucideIcon } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { useAdminStats } from '@/hooks/useAdminData';

interface StatItem {
  label: string;
  hint: string;
  icon: LucideIcon;
  value: number | undefined;
}

export function StatsGrid() {
  const { data, error, isPending } = useAdminStats();

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertDescription>We could not load account statistics. Refresh the page to try again.</AlertDescription>
      </Alert>
    );
  }

  const stats: StatItem[] = [
    { label: 'Total registered users', hint: 'All accounts', icon: Users, value: data?.totalUsers },
    { label: 'Administrators', hint: 'Accounts with admin access', icon: ShieldCheck, value: data?.administrators },
    { label: 'Clients', hint: 'Standard client accounts', icon: UserRound, value: data?.clients },
    { label: 'Recent registrations', hint: 'Joined in the last 7 days', icon: UserPlus, value: data?.recentRegistrations },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.label} className="border-border bg-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{stat.label}</CardTitle>
            <stat.icon className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
          </CardHeader>
          <CardContent>
            {isPending ? (
              <Skeleton className="h-8 w-20" />
            ) : (
              <p className="text-3xl font-semibold tabular-nums">{stat.value ?? 0}</p>
            )}
            <p className="mt-1 text-xs text-muted-foreground">{stat.hint}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
