import { Link } from 'react-router-dom';
import { AuthShell } from '@/components/auth/AuthShell';
import { LoginForm } from '@/components/auth/LoginForm';

export default function Login() {
  return (
    <AuthShell
      title="Welcome back"
      description="Sign in to continue to OLAYO Flow."
      footer={
        <>
          New to OLAYO?{' '}
          <Link to="/register" className="font-medium text-primary hover:underline">
            Create an account
          </Link>
        </>
      }
    >
      <LoginForm />
    </AuthShell>
  );
}
