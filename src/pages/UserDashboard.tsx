import { LogOut } from 'lucide-react';
import { BrandMark } from '@/components/BrandMark';
import { ProfileCard } from '@/components/account/ProfileCard';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';

export default function UserDashboard() {
  const { profile, profileError, signOut } = useAuth();
  const firstName = profile?.full_name.split(' ')[0];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <BrandMark />
          <Button variant="outline" size="sm" onClick={() => void signOut()}>
            <LogOut className="h-4 w-4" aria-hidden="true" />
            Sign out
          </Button>
        </div>
      </header>
      <main className="mx-auto max-w-5xl space-y-8 px-6 py-10">
        <div className="space-y-1">
          <h1 className="text-3xl font-semibold tracking-tight text-balance">
            {firstName ? `Welcome back, ${firstName}` : 'Welcome back'}
          </h1>
          <p className="text-muted-foreground">Your OLAYO account overview.</p>
        </div>
        {profile ? (
          <ProfileCard profile={profile} />
        ) : (
          <Alert variant="destructive">
            <AlertDescription>
              {profileError
                ? 'We could not load your profile. Refresh the page or sign in again.'
                : 'Your profile is not available yet. Refresh the page in a moment.'}
            </AlertDescription>
          </Alert>
        )}
      </main>
    </div>
  );
}
