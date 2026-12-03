import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { RoleFilter, SortOrder } from '@/lib/admin-users';

export interface UserFilters {
  search: string;
  role: RoleFilter;
  sort: SortOrder;
}

interface UserFilterBarProps {
  filters: UserFilters;
  onChange: (patch: Partial<UserFilters>) => void;
}

const roleOptions: { value: RoleFilter; label: string }[] = [
  { value: 'all', label: 'All roles' },
  { value: 'admin', label: 'Administrators' },
  { value: 'client', label: 'Clients' },
];

const sortOptions: { value: SortOrder; label: string }[] = [
  { value: 'newest', label: 'Newest first' },
  { value: 'oldest', label: 'Oldest first' },
];

export function UserFilterBar({ filters, onChange }: UserFilterBarProps) {
  return (
    <div className="flex flex-col gap-3 md:flex-row md:items-center">
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
        <Input
          type="search"
          value={filters.search}
          onChange={(event) => onChange({ search: event.target.value })}
          placeholder="Search by name or email"
          aria-label="Search by name or email"
          className="pl-9"
        />
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Select value={filters.role} onValueChange={(value) => onChange({ role: value as RoleFilter })}>
          <SelectTrigger className="sm:w-44" aria-label="Filter by role">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {roleOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={filters.sort} onValueChange={(value) => onChange({ sort: value as SortOrder })}>
          <SelectTrigger className="sm:w-44" aria-label="Sort by registration date">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {sortOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
