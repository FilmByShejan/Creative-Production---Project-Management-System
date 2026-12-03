import { beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { fetchAdminStats, fetchAdminUsers } from '@/lib/admin-users';
import {
  getLocalProfile,
  getLocalSession,
  localSignIn,
  localSignOut,
  localSignUp,
  localUpdatePassword,
} from '@/lib/local-auth';

describe('local auth and admin store', () => {
  beforeAll(() => {
    if (!window.localStorage) {
      const store = new Map<string, string>();
      Object.defineProperty(window, 'localStorage', {
        value: {
          getItem: (key: string) => store.get(key) ?? null,
          setItem: (key: string, value: string) => store.set(key, String(value)),
          removeItem: (key: string) => store.delete(key),
          clear: () => store.clear(),
        },
        configurable: true,
      });
    }
  });

  beforeEach(() => {
    window.localStorage.clear();
  });

  it('signs in seeded admin and client demo accounts', async () => {
    const adminResult = await localSignIn('admin@olayo.agency', 'admin1234');
    expect(adminResult.error).toBeNull();
    expect(adminResult.session?.user.email).toBe('admin@olayo.agency');
    expect(getLocalProfile(adminResult.session!.user.id)?.role).toBe('admin');

    await localSignOut();
    expect(getLocalSession()).toBeNull();

    const badResult = await localSignIn('admin@olayo.agency', 'wrong-password');
    expect(badResult.session).toBeNull();
    expect(badResult.error?.code).toBe('invalid_credentials');
  });

  it('registers a new client account, rejects duplicates, and updates password', async () => {
    const signup = await localSignUp({
      fullName: 'Ada Lovelace',
      email: 'ada@example.com',
      password: 'password123',
    });
    expect(signup.error).toBeNull();
    expect(signup.session).not.toBeNull();
    expect(getLocalProfile(signup.session!.user.id)?.role).toBe('client');

    const duplicate = await localSignUp({
      fullName: 'Ada Again',
      email: 'ADA@example.com',
      password: 'password123',
    });
    expect(duplicate.error?.code).toBe('user_already_exists');

    const pwUpdate = await localUpdatePassword('newpass1234');
    expect(pwUpdate.error).toBeNull();

    await localSignOut();
    const loginNew = await localSignIn('ada@example.com', 'newpass1234');
    expect(loginNew.error).toBeNull();
  });

  it('computes admin stats and filters users locally', async () => {
    const stats = await fetchAdminStats();
    expect(stats.totalUsers).toBeGreaterThanOrEqual(6);
    expect(stats.administrators).toBeGreaterThanOrEqual(2);
    expect(stats.clients).toBeGreaterThanOrEqual(4);

    const adminsOnly = await fetchAdminUsers({
      search: 'alex',
      role: 'admin',
      sort: 'newest',
      page: 1,
      pageSize: 10,
    });
    expect(adminsOnly.total).toBe(1);
    expect(adminsOnly.rows[0].email).toBe('admin@olayo.agency');
  });
});
