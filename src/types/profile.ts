export type UserRole = 'admin' | 'client';

export type AccountStatus = 'active' | 'suspended';

export interface Profile {
  id: string;
  full_name: string;
  email: string;
  role: UserRole;
  status: AccountStatus;
  created_at: string;
}
