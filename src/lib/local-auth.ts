import type { Profile } from '@/types/profile';

export interface LocalSession {
  user: {
    id: string;
    email: string;
  };
}

interface StoredUser extends Profile {
  password: string;
}

const USERS_STORAGE_KEY = 'olayo_local_users_v1';
const SESSION_STORAGE_KEY = 'olayo_local_session_v1';
const memoryFallback = new Map<string, string>();

function getStorage(): Pick<Storage, 'getItem' | 'setItem' | 'removeItem'> {
  if (typeof window !== 'undefined' && typeof window.localStorage?.getItem === 'function') {
    return window.localStorage;
  }
  return {
    getItem: (key) => memoryFallback.get(key) ?? null,
    setItem: (key, value) => {
      memoryFallback.set(key, value);
    },
    removeItem: (key) => {
      memoryFallback.delete(key);
    },
  };
}

const DAY_MS = 24 * 60 * 60 * 1000;

function createSeedUsers(): StoredUser[] {
  const now = Date.now();
  return [
    {
      id: 'local-user-admin-1',
      full_name: 'Alex Rivera',
      email: 'admin@olayo.agency',
      password: 'admin1234',
      role: 'admin',
      status: 'active',
      created_at: new Date(now - 45 * DAY_MS).toISOString(),
    },
    {
      id: 'local-user-client-1',
      full_name: 'Elena Vance',
      email: 'client@olayo.agency',
      password: 'client1234',
      role: 'client',
      status: 'active',
      created_at: new Date(now - 2 * DAY_MS).toISOString(),
    },
    {
      id: 'local-user-admin-2',
      full_name: 'Sam Chen',
      email: 'sam@olayo.agency',
      password: 'password123',
      role: 'admin',
      status: 'active',
      created_at: new Date(now - 30 * DAY_MS).toISOString(),
    },
    {
      id: 'local-user-client-2',
      full_name: 'Jordan Martinez',
      email: 'jordan@northstar.co',
      password: 'password123',
      role: 'client',
      status: 'active',
      created_at: new Date(now - 1 * DAY_MS).toISOString(),
    },
    {
      id: 'local-user-client-3',
      full_name: 'Taylor Kim',
      email: 'taylor@vanguard.io',
      password: 'password123',
      role: 'client',
      status: 'active',
      created_at: new Date(now - 5 * DAY_MS).toISOString(),
    },
    {
      id: 'local-user-client-4',
      full_name: 'Maya Patel',
      email: 'maya@lumina.studio',
      password: 'password123',
      role: 'client',
      status: 'suspended',
      created_at: new Date(now - 14 * DAY_MS).toISOString(),
    },
  ];
}

function toProfile(user: StoredUser): Profile {
  const { password: _password, ...profile } = user;
  return profile;
}

function readUsers(): StoredUser[] {
  try {
    const raw = getStorage().getItem(USERS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as StoredUser[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch {
    // Fall back to seed data when storage is unavailable or corrupted.
  }
  const seeded = createSeedUsers();
  writeUsers(seeded);
  return seeded;
}

function writeUsers(users: StoredUser[]): void {
  try {
    getStorage().setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  } catch {
    // Ignore storage quota errors in restricted environments.
  }
}

export function getLocalSession(): LocalSession | null {
  try {
    const raw = getStorage().getItem(SESSION_STORAGE_KEY);
    if (!raw) {
      return null;
    }
    const parsed = JSON.parse(raw) as LocalSession;
    return parsed?.user?.id ? parsed : null;
  } catch {
    return null;
  }
}

function writeSession(session: LocalSession | null): void {
  try {
    const storage = getStorage();
    if (session) {
      storage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
    } else {
      storage.removeItem(SESSION_STORAGE_KEY);
    }
  } catch {
    // Ignore storage errors in restricted environments.
  }
}

type AuthListener = (session: LocalSession | null) => void;
const listeners = new Set<AuthListener>();

function notifyListeners(session: LocalSession | null): void {
  listeners.forEach((listener) => listener(session));
}

export function subscribeLocalAuth(listener: AuthListener): () => void {
  listeners.add(listener);
  listener(getLocalSession());
  return () => {
    listeners.delete(listener);
  };
}

export async function localSignIn(
  email: string,
  password: string
): Promise<{ session: LocalSession | null; error: { code: string; message: string; status: number } | null }> {
  const normalizedEmail = email.trim().toLowerCase();
  const user = readUsers().find((entry) => entry.email.toLowerCase() === normalizedEmail);

  if (!user || user.password !== password) {
    return {
      session: null,
      error: { code: 'invalid_credentials', message: 'Invalid login credentials', status: 400 },
    };
  }

  const session: LocalSession = { user: { id: user.id, email: user.email } };
  writeSession(session);
  notifyListeners(session);
  return { session, error: null };
}

export async function localSignUp(input: {
  fullName: string;
  email: string;
  password: string;
}): Promise<{ session: LocalSession | null; error: { code: string; message: string; status: number } | null }> {
  const normalizedEmail = input.email.trim().toLowerCase();
  const users = readUsers();

  if (users.some((entry) => entry.email.toLowerCase() === normalizedEmail)) {
    return {
      session: null,
      error: { code: 'user_already_exists', message: 'An account with this email already exists.', status: 400 },
    };
  }

  const newUser: StoredUser = {
    id: `local-user-${Date.now()}`,
    full_name: input.fullName.trim().slice(0, 100),
    email: normalizedEmail,
    password: input.password,
    role: 'client',
    status: 'active',
    created_at: new Date().toISOString(),
  };

  writeUsers([newUser, ...users]);

  const session: LocalSession = { user: { id: newUser.id, email: newUser.email } };
  writeSession(session);
  notifyListeners(session);
  return { session, error: null };
}

export async function localSignOut(): Promise<void> {
  writeSession(null);
  notifyListeners(null);
}

export async function localRequestPasswordReset(_email: string): Promise<{ error: null }> {
  return { error: null };
}

export async function localUpdatePassword(
  newPassword: string
): Promise<{ error: { code: string; message: string } | null }> {
  const session = getLocalSession();
  if (!session) {
    return { error: { code: 'not_authenticated', message: 'Sign in before updating your password.' } };
  }

  const users = readUsers();
  const updated = users.map((entry) =>
    entry.id === session.user.id ? { ...entry, password: newPassword } : entry
  );
  writeUsers(updated);
  return { error: null };
}

export function getLocalProfile(userId: string): Profile | null {
  const user = readUsers().find((entry) => entry.id === userId);
  return user ? toProfile(user) : null;
}

export function listLocalProfiles(): Profile[] {
  return readUsers().map(toProfile);
}
