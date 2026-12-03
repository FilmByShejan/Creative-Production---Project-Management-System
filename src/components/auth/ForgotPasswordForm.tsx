import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { isRateLimitError } from '@/lib/auth-helpers';
import { forgotPasswordSchema, type ForgotPasswordValues } from '@/lib/auth-schemas';
import { localRequestPasswordReset } from '@/lib/local-auth';

export function ForgotPasswordForm() {
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const form = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: '' },
  });

  async function onSubmit(values: ForgotPasswordValues) {
    setErrorMessage(null);
    const { error } = await localRequestPasswordReset(values.email);

    if (error && isRateLimitError(error)) {
      setErrorMessage('Too many requests. Wait a moment and try again.');
      return;
    }
    setSentTo(values.email);
  }

  if (sentTo) {
    return (
      <Alert>
        <AlertDescription>
          If an account exists for {sentTo}, a password reset link is on its way. Check your inbox.
        </AlertDescription>
      </Alert>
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
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input type="email" autoComplete="email" placeholder="you@company.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
          {form.formState.isSubmitting ? 'Sending link...' : 'Send reset link'}
        </Button>
      </form>
    </Form>
  );
}
