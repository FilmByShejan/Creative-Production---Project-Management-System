import { AdminPageHeader } from '@/components/admin/AdminPageHeader';
import { ProfileCard } from '@/components/account/ProfileCard';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useAuth } from '@/contexts/AuthContext';

export default function AdminSettings() {
  const { profile, profileError } = useAuth();

  return (
    <>
      <AdminPageHeader
        title="Settings"
        description="Your administrator account. Roles are assigned in the database, not in this interface."
      />
      {profile ? (
        <ProfileCard profile={profile} />
      ) : (
        <Alert variant="destructive">
          <AlertDescription>
            {profileError
              ? 'We could not load your account details. Refresh the page to try again.'
              : 'Your account details are not available yet.'}
          </AlertDescription>
        </Alert>
      )}
    </>
  );
}
