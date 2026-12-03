import { useQuery, useQueryClient } from '@tanstack/react-query';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { localSignOut, subscribeLocalAuth, type LocalSession } from '@/lib/local-auth';
import { fetchOwnProfile } from '@/lib/profiles';
import type { Profile } from '@/types/profile';

interface AuthContextValue {
  session: LocalSession | null;
  profile: Profile | null;
  profileError: Error | null;
  isLoading: boolean;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();
  const [session, setSession] = useState<LocalSession | null>(null);
  const [isSessionReady, setIsSessionReady] = useState(false);

  useEffect(() => {
    const unsubscribe = subscribeLocalAuth((nextSession) => {
      setSession(nextSession);
      setIsSessionReady(true);
    });
    return unsubscribe;
  }, []);

  const userId = session?.user.id;
  const profileQuery = useQuery({
    queryKey: ['profile', userId],
    queryFn: () => fetchOwnProfile(userId as string),
    enabled: Boolean(userId),
  });

  const signOut = useCallback(async () => {
    await localSignOut();
    queryClient.removeQueries();
  }, [queryClient]);

  const profile = profileQuery.data ?? null;
  const profileError = profileQuery.error;
  const isProfilePending = Boolean(userId) && profileQuery.isPending;

  const value = useMemo<AuthContextValue>(
    () => ({
      session,
      profile,
      profileError,
      isLoading: !isSessionReady || isProfilePending,
      signOut,
    }),
    [session, profile, profileError, isSessionReady, isProfilePending, signOut]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
