import { useState } from 'react';
import { AdminPageHeader } from '@/components/admin/AdminPageHeader';
import { UserDetailsSheet } from '@/components/admin/UserDetailsSheet';
import { UserFilterBar, type UserFilters } from '@/components/admin/UserFilterBar';
import { UsersPagination } from '@/components/admin/UsersPagination';
import { UsersTable } from '@/components/admin/UsersTable';
import { useAdminUsers } from '@/hooks/useAdminData';
import { useDebouncedValue } from '@/hooks/useDebouncedValue';
import { USERS_PAGE_SIZE } from '@/lib/admin-users';
import type { Profile } from '@/types/profile';

const SEARCH_DEBOUNCE_MS = 300;

const initialFilters: UserFilters = { search: '', role: 'all', sort: 'newest' };

export default function UserManagement() {
  const [filters, setFilters] = useState<UserFilters>(initialFilters);
  const [page, setPage] = useState(1);
  const [selectedUser, setSelectedUser] = useState<Profile | null>(null);
  const debouncedSearch = useDebouncedValue(filters.search, SEARCH_DEBOUNCE_MS);

  const usersQuery = useAdminUsers({
    search: debouncedSearch,
    role: filters.role,
    sort: filters.sort,
    page,
    pageSize: USERS_PAGE_SIZE,
  });

  function handleFiltersChange(patch: Partial<UserFilters>) {
    setFilters((previous) => ({ ...previous, ...patch }));
    setPage(1);
  }

  return (
    <>
      <AdminPageHeader
        title="User Management"
        description="A read-only view of registered accounts, searchable and sortable by registration date."
      />
      <UserFilterBar filters={filters} onChange={handleFiltersChange} />
      <UsersTable
        rows={usersQuery.data?.rows ?? []}
        isPending={usersQuery.isPending}
        error={usersQuery.error}
        isFiltered={Boolean(debouncedSearch) || filters.role !== 'all'}
        onSelect={setSelectedUser}
        onRetry={() => void usersQuery.refetch()}
      />
      <UsersPagination
        page={page}
        pageSize={USERS_PAGE_SIZE}
        total={usersQuery.data?.total ?? 0}
        onPageChange={setPage}
      />
      <UserDetailsSheet
        user={selectedUser}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedUser(null);
          }
        }}
      />
    </>
  );
}
