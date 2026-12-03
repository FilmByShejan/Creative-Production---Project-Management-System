import { Link } from 'react-router-dom';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { AuthShell } from '@/components/auth/AuthShell';
import { ResetPasswordForm } from '@/components/auth/ResetPasswordForm';
import { FullPageLoader } from '@/components/FullPageLoader';
import { useAuth } from '@/contexts/AuthContext';
import { homePathForRole } from '@/lib/auth-helpers';

export default function ResetPassword() {
  const { session, profile, isLoading } = useAuth();

  if (isLoading) {
    return <FullPageLoader />;
  }

  if (!session) {
    return (
      <AuthShell title="This reset link has expired" description="Request a new link to choose a new password.">
        <div className="space-y-4">
          <Alert variant="destructive">
            <AlertDescription>The reset link is invalid or has already been used.</AlertDescription>
          </Alert>
          <Button asChild className="w-full">
            <Link to="/forgot-password">Request a new link</Link>
          </Button>
        </div>
      </AuthShell>
    );
  }

  return (
    <AuthShell title="Set a new password" description="Choose a new password for your account.">
      <ResetPasswordForm homePath={homePathForRole(profile?.role)} />
    </AuthShell>
  );
}
