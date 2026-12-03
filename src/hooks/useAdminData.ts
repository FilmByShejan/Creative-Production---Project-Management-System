import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { fetchAdminStats, fetchAdminUsers, type UserListQuery } from '@/lib/admin-users';

export function useAdminStats() {
  return useQuery({
    queryKey: ['admin', 'stats'],
    queryFn: fetchAdminStats,
  });
}

export function useAdminUsers(query: UserListQuery) {
  return useQuery({
    queryKey: ['admin', 'users', query],
    queryFn: () => fetchAdminUsers(query),
    placeholderData: keepPreviousData,
  });
}
