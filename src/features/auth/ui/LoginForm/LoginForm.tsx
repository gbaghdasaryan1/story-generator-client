import { useState, FormEvent } from 'react';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { FormField, Button, AuthCard } from '@/shared/ui';
import { authApi } from '../../api/auth.api';
import { useAuthStore } from '../../model/auth.store';
import styles from './LoginForm.module.scss';

export const LoginForm: React.FC = () => {
  const router = useRouter();
  const setUser = useAuthStore((state) => state.setUser);
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string; general?: string }>({});

  const loginMutation = useMutation({
    mutationFn: authApi.login,
    onSuccess: (data) => {
      setUser(data.user, data.accessToken);
      router.push('/dashboard');
    },
    onError: (error: Error) => {
      setErrors({ general: error.message || 'Login failed. Please check your credentials.' });
    },
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrors({});

    // Validation
    const newErrors: typeof errors = {};
    if (!email) newErrors.email = 'Email is required';
    if (!password) newErrors.password = 'Password is required';
    if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = 'Email is invalid';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    loginMutation.mutate({ email, password });
  };

  return (
    <AuthCard title="Welcome Back" subtitle="Sign in to your account to continue">
      <form onSubmit={handleSubmit} className={styles.form}>
        {errors.general && <div className={styles.errorMessage}>{errors.general}</div>}
        
        {loginMutation.isSuccess && (
          <div className={styles.successMessage}>Login successful! Redirecting...</div>
        )}

        <FormField
          label="Email"
          type="email"
          placeholder="your@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
          disabled={loginMutation.isPending}
        />

        <FormField
          label="Password"
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
          disabled={loginMutation.isPending}
        />

        <div className={styles.forgotPassword}>
          <Link href="/forgot-password">Forgot password?</Link>
        </div>

        <Button
          type="submit"
          variant="primary"
          size="large"
          fullWidth
          isLoading={loginMutation.isPending}
        >
          Sign In
        </Button>

        <div className={styles.footer}>
          Don&apos;t have an account?{' '}
          <Link href="/register" className={styles.link}>
            Sign up
          </Link>
        </div>
      </form>
    </AuthCard>
  );
};
