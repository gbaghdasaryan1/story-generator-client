import { useState, FormEvent } from 'react';
import { useMutation } from '@tanstack/react-query';
import Link from 'next/link';
import { FormField, Button, AuthCard } from '@/shared/ui';
import { authApi } from '../../api/auth.api';
import styles from './ForgotPasswordForm.module.scss';

export const ForgotPasswordForm: React.FC = () => {
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState<{ email?: string; general?: string }>({});

  const forgotPasswordMutation = useMutation({
    mutationFn: authApi.forgotPassword,
    onSuccess: () => {
      setEmail('');
    },
    onError: (error: Error) => {
      setErrors({ general: error.message || 'Failed to send reset email. Please try again.' });
    },
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrors({});

    // Validation
    const newErrors: typeof errors = {};
    if (!email) newErrors.email = 'Email is required';
    if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = 'Email is invalid';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    forgotPasswordMutation.mutate({ email });
  };

  return (
    <AuthCard
      title="Forgot Password?"
      subtitle="Enter your email and we&apos;ll send you a reset link"
    >
      <form onSubmit={handleSubmit} className={styles.form}>
        {errors.general && <div className={styles.errorMessage}>{errors.general}</div>}
        
        {forgotPasswordMutation.isSuccess && (
          <div className={styles.successMessage}>
            Password reset email sent! Check your inbox.
          </div>
        )}

        <FormField
          label="Email"
          type="email"
          placeholder="your@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
          disabled={forgotPasswordMutation.isPending}
        />

        <Button
          type="submit"
          variant="primary"
          size="large"
          fullWidth
          isLoading={forgotPasswordMutation.isPending}
        >
          Send Reset Link
        </Button>

        <div className={styles.footer}>
          Remember your password?{' '}
          <Link href="/login" className={styles.link}>
            Back to login
          </Link>
        </div>
      </form>
    </AuthCard>
  );
};
