import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { PasswordInput } from '@/components/auth/PasswordInput';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { getPasswordUpdateErrorMessage } from '@/lib/auth-helpers';
import { resetPasswordSchema, type ResetPasswordValues } from '@/lib/auth-schemas';
import { localUpdatePassword } from '@/lib/local-auth';

interface ResetPasswordFormProps {
  homePath: string;
}

export function ResetPasswordForm({ homePath }: ResetPasswordFormProps) {
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isUpdated, setIsUpdated] = useState(false);
  const form = useForm<ResetPasswordValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { password: '', confirmPassword: '' },
  });

  async function onSubmit(values: ResetPasswordValues) {
    setErrorMessage(null);
    const { error } = await localUpdatePassword(values.password);
    if (error) {
      setErrorMessage(getPasswordUpdateErrorMessage(error));
      return;
    }
    setIsUpdated(true);
  }

  if (isUpdated) {
    return (
      <div className="space-y-4">
        <Alert>
          <AlertDescription>Your password has been updated.</AlertDescription>
        </Alert>
        <Button asChild className="w-full">
          <Link to={homePath}>Continue to your account</Link>
        </Button>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5" noValidate>
        {errorMessage && (
          <Alert variant="destructive">
            <AlertDescription>{errorMessage}</AlertDescription>
          </Alert>
        )}
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>New password</FormLabel>
              <FormControl>
                <PasswordInput autoComplete="new-password" {...field} />
              </FormControl>
              <FormDescription>Use at least 8 characters.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="confirmPassword"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Confirm new password</FormLabel>
              <FormControl>
                <PasswordInput autoComplete="new-password" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
          {form.formState.isSubmitting ? 'Updating password...' : 'Update password'}
        </Button>
      </form>
    </Form>
  );
}
