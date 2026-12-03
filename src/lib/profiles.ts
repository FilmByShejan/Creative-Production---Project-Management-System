import { getLocalProfile } from '@/lib/local-auth';
import type { Profile } from '@/types/profile';

export async function fetchOwnProfile(userId: string): Promise<Profile | null> {
  return getLocalProfile(userId);
}
