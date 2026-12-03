import { sanitizeSearchTerm } from '@/lib/auth-helpers';
import { listLocalProfiles } from '@/lib/local-auth';
import type { Profile, UserRole } from '@/types/profile';

export const USERS_PAGE_SIZE = 10;

const RECENT_WINDOW_DAYS = 7;

export type RoleFilter = 'all' | UserRole;
export type SortOrder = 'newest' | 'oldest';

export interface UserListQuery {
  search: string;
  role: RoleFilter;
  sort: SortOrder;
  page: number;
  pageSize: number;
}

export interface UserListResult {
  rows: Profile[];
  total: number;
}

export interface AdminStats {
  totalUsers: number;
  administrators: number;
  clients: number;
  recentRegistrations: number;
}

export async function fetchAdminUsers(query: UserListQuery): Promise<UserListResult> {
  const term = sanitizeSearchTerm(query.search).toLowerCase();

  const filtered = listLocalProfiles()
    .filter((profile) => {
      if (query.role !== 'all' && profile.role !== query.role) {
        return false;
      }
      if (!term) {
        return true;
      }
      return (
        profile.full_name.toLowerCase().includes(term) ||
        profile.email.toLowerCase().includes(term)
      );
    })
    .sort((a, b) => {
      const diff = Date.parse(a.created_at) - Date.parse(b.created_at);
      return query.sort === 'oldest' ? diff : -diff;
    });

  const from = (query.page - 1) * query.pageSize;
  const rows = filtered.slice(from, from + query.pageSize);
  return { rows, total: filtered.length };
}

export async function fetchAdminStats(): Promise<AdminStats> {
  const profiles = listLocalProfiles();
  const sinceMs = Date.now() - RECENT_WINDOW_DAYS * 24 * 60 * 60 * 1000;

  return {
    totalUsers: profiles.length,
    administrators: profiles.filter((p) => p.role === 'admin').length,
    clients: profiles.filter((p) => p.role === 'client').length,
    recentRegistrations: profiles.filter((p) => Date.parse(p.created_at) >= sinceMs).length,
  };
}
