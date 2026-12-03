import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { AccountStatus, UserRole } from '@/types/profile';

const roleLabels: Record<UserRole, string> = {
  admin: 'Administrator',
  client: 'Client',
};

const statusLabels: Record<AccountStatus, string> = {
  active: 'Active',
  suspended: 'Suspended',
};

export function RoleBadge({ role }: { role: UserRole }) {
  return (
    <Badge
      variant="outline"
      className={cn(
        role === 'admin' ? 'border-primary/40 bg-primary/10 text-primary' : 'border-border text-muted-foreground'
      )}
    >
      {roleLabels[role]}
    </Badge>
  );
}

export function StatusBadge({ status }: { status: AccountStatus }) {
  return (
    <Badge
      variant="outline"
      className={cn(
        status === 'active' ? 'border-status-success/30 text-status-success' : 'border-status-error/30 text-status-error'
      )}
    >
      {statusLabels[status]}
    </Badge>
  );
}
