import { Link, Navigate, useSearchParams } from 'react-router-dom';
import { AuthShell } from '@/components/auth/AuthShell';
import { FullPageLoader } from '@/components/FullPageLoader';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { homePathForRole, safeNextPath } from '@/lib/auth-helpers';

// Supabase returns email-link results in the URL hash (or query for some flows); the client consumes them on load.
function readCallbackError(searchParams: URLSearchParams): string | null {
  const hashParams = new URLSearchParams(window.location.hash.slice(1));
  const errorCode = hashParams.get('error') ?? searchParams.get('error');
  const description = hashParams.get('error_description') ?? searchParams.get('error_description');

  if (!errorCode && !description) {
    return null;
  }
  return description?.replace(/\+/g, ' ') ?? 'The link is invalid or has expired.';
}

export default function AuthCallback() {
  const [searchParams] = useSearchParams();
  const { session, profile, isLoading } = useAuth();

  if (isLoading) {
    return <FullPageLoader />;
  }

  if (session) {
    const destination = safeNextPath(searchParams.get('next')) ?? homePathForRole(profile?.role);
    return <Navigate to={destination} replace />;
  }

  const callbackError = readCallbackError(searchParams);

  return (
    <AuthShell
      title={callbackError ? 'We could not verify this link' : 'This link has expired'}
      description="Sign in again or request a new email."
    >
      <div className="space-y-4">
        {callbackError && (
          <Alert variant="destructive">
            <AlertDescription>{callbackError}</AlertDescription>
          </Alert>
        )}
        <Button asChild className="w-full">
          <Link to="/login">Back to sign in</Link>
        </Button>
      </div>
    </AuthShell>
  );
}
