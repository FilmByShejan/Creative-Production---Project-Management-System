import { RoleBadge, StatusBadge } from '@/components/account/AccountBadges';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { formatDate } from '@/lib/format';
import type { Profile } from '@/types/profile';

const SKELETON_ROW_COUNT = 5;
const COLUMN_COUNT = 7;

interface UsersTableProps {
  rows: Profile[];
  isPending: boolean;
  error: Error | null;
  isFiltered: boolean;
  onSelect: (user: Profile) => void;
  onRetry: () => void;
}

function shortenId(id: string): string {
  return `${id.slice(0, 8)}...`;
}

export function UsersTable({ rows, isPending, error, isFiltered, onSelect, onRetry }: UsersTableProps) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border bg-card">
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead>User ID</TableHead>
            <TableHead>Full name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>Registration date</TableHead>
            <TableHead>Account status</TableHead>
            <TableHead className="text-right">
              <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isPending && Array.from({ length: SKELETON_ROW_COUNT }, (_, index) => <SkeletonRow key={index} />)}
          {!isPending && error && (
            <TableRow className="hover:bg-transparent">
              <TableCell colSpan={COLUMN_COUNT}>
                <div className="flex flex-col items-start gap-3 py-6">
                  <p className="text-sm text-destructive">We could not load users. Check your connection and try again.</p>
                  <Button variant="outline" size="sm" onClick={onRetry}>
                    Try again
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          )}
          {!isPending && !error && rows.length === 0 && (
            <TableRow className="hover:bg-transparent">
              <TableCell colSpan={COLUMN_COUNT} className="py-10 text-center text-sm text-muted-foreground">
                {isFiltered ? 'No users match your search or filters.' : 'No registered users yet.'}
              </TableCell>
            </TableRow>
          )}
          {!isPending &&
            !error &&
            rows.map((user) => <UserRow key={user.id} user={user} onSelect={onSelect} />)}
        </TableBody>
      </Table>
    </div>
  );
}

function UserRow({ user, onSelect }: { user: Profile; onSelect: (user: Profile) => void }) {
  const displayName = user.full_name || user.email;

  return (
    <TableRow>
      <TableCell className="font-mono text-xs text-muted-foreground" title={user.id}>
        {shortenId(user.id)}
      </TableCell>
      <TableCell className="font-medium">{user.full_name || 'Not provided'}</TableCell>
      <TableCell>{user.email}</TableCell>
      <TableCell>
        <RoleBadge role={user.role} />
      </TableCell>
      <TableCell className="whitespace-nowrap">{formatDate(user.created_at)}</TableCell>
      <TableCell>
        <StatusBadge status={user.status} />
      </TableCell>
      <TableCell className="text-right">
        <Button variant="ghost" size="sm" onClick={() => onSelect(user)} aria-label={`View details for ${displayName}`}>
          View
        </Button>
      </TableCell>
    </TableRow>
  );
}

function SkeletonRow() {
  return (
    <TableRow className="hover:bg-transparent">
      {Array.from({ length: COLUMN_COUNT }, (_, index) => (
        <TableCell key={index}>
          <Skeleton className="h-4 w-full max-w-24" />
        </TableCell>
      ))}
    </TableRow>
  );
}
