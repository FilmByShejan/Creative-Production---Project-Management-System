import type { ReactNode } from 'react';
import { RoleBadge, StatusBadge } from '@/components/account/AccountBadges';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { formatDate } from '@/lib/format';
import { cn } from '@/lib/utils';
import type { Profile } from '@/types/profile';

interface DetailItem {
  label: string;
  value: ReactNode;
  mono?: boolean;
}

export function ProfileDetailList({ profile }: { profile: Profile }) {
  const items: DetailItem[] = [
    { label: 'Full name', value: profile.full_name || 'Not provided' },
    { label: 'Email', value: profile.email },
    { label: 'User ID', value: profile.id, mono: true },
    { label: 'Account role', value: <RoleBadge role={profile.role} /> },
    { label: 'Registration date', value: formatDate(profile.created_at) },
    { label: 'Account status', value: <StatusBadge status={profile.status} /> },
  ];

  return (
    <dl className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
      {items.map((item) => (
        <div key={item.label} className="min-w-0 space-y-1">
          <dt className="text-sm text-muted-foreground">{item.label}</dt>
          <dd className={cn('break-all text-sm font-medium', item.mono && 'font-mono text-xs')}>{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function ProfileCard({ profile }: { profile: Profile }) {
  return (
    <Card className="border-border bg-card">
      <CardHeader>
        <CardTitle>Profile information</CardTitle>
        <CardDescription>Your account details as stored in OLAYO Flow.</CardDescription>
      </CardHeader>
      <CardContent>
        <ProfileDetailList profile={profile} />
      </CardContent>
    </Card>
  );
}
