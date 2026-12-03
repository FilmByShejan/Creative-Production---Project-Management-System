import type { UserRole } from '@/types/profile';

const ADMIN_HOME_PATH = '/admin';
const CLIENT_HOME_PATH = '/dashboard';

interface AuthErrorShape {
  code?: string;
  message?: string;
  status?: number;
}

function readAuthError(error: unknown): AuthErrorShape {
  return (error ?? {}) as AuthErrorShape;
}

export function homePathForRole(role: UserRole | undefined): string {
  return role === 'admin' ? ADMIN_HOME_PATH : CLIENT_HOME_PATH;
}

export function getAuthCallbackUrl(nextPath?: string): string {
  const callbackUrl = new URL(`${window.location.origin}/auth/callback`);
  if (nextPath) {
    callbackUrl.searchParams.set('next', nextPath);
  }
  return callbackUrl.toString();
}

export function safeNextPath(value: string | null): string | null {
  if (!value || !value.startsWith('/') || value.startsWith('//')) {
    return null;
  }
  return value;
}

export function sanitizeSearchTerm(value: string): string {
  return value.replace(/[%_*,()\\]/g, ' ').trim();
}

export function isRateLimitError(error: unknown): boolean {
  const { code, status } = readAuthError(error);
  return status === 429 || code === 'over_request_rate_limit' || code === 'over_email_send_rate_limit';
}

export function getSignInErrorMessage(error: unknown): string {
  const { code, message = '', status } = readAuthError(error);
  if (code === 'email_not_confirmed' || /email not confirmed/i.test(message)) {
    return 'Confirm your email address first. Open the verification link we sent you, then sign in again.';
  }
  if (isRateLimitError(error)) {
    return 'Too many attempts. Wait a moment and try again.';
  }
  if (code === 'invalid_credentials' || status === 400) {
    return 'Invalid email or password.';
  }
  return 'We could not sign you in right now. Please try again.';
}

export function getSignUpErrorMessage(error: unknown): string {
  const { code, message } = readAuthError(error);
  if (isRateLimitError(error)) {
    return 'Too many sign-up attempts. Wait a moment and try again.';
  }
  if (code === 'user_already_exists' && message) {
    return message;
  }
  if (code === 'weak_password' && message) {
    return message;
  }
  return 'We could not create your account. Check your details and try again.';
}

export function getPasswordUpdateErrorMessage(error: unknown): string {
  const { code, message } = readAuthError(error);
  if (isRateLimitError(error)) {
    return 'Too many attempts. Wait a moment and try again.';
  }
  if (code === 'weak_password' && message) {
    return message;
  }
  return 'We could not update your password. Request a new reset link and try again.';
}
