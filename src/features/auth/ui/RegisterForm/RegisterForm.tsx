import { useState, FormEvent } from 'react';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { FormField, Button, AuthCard } from '@/shared/ui';
import { authApi } from '../../api/auth.api';
import { useAuthStore } from '../../model/auth.store';
import styles from './RegisterForm.module.scss';

export const RegisterForm: React.FC = () => {
  const router = useRouter();
  const setUser = useAuthStore((state) => state.setUser);
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
    general?: string;
  }>({});

  const registerMutation = useMutation({
    mutationFn: authApi.register,
    onSuccess: (data) => {
      setUser(data.user, data.accessToken);
      router.push('/dashboard');
    },
    onError: (error: Error) => {
      setErrors({ general: error.message || 'Registration failed. Please try again.' });
    },
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrors({});

    // Validation
    const newErrors: typeof errors = {};
    if (!name) newErrors.name = 'Name is required';
    if (!email) newErrors.email = 'Email is required';
    if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = 'Email is invalid';
    if (!password) newErrors.password = 'Password is required';
    if (password.length < 8) newErrors.password = 'Password must be at least 8 characters';
    if (!confirmPassword) newErrors.confirmPassword = 'Please confirm your password';
    if (password !== confirmPassword) newErrors.confirmPassword = 'Passwords do not match';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    registerMutation.mutate({ email, password });
  };

  return (
    <AuthCard title="Create Your Account" subtitle="Join Story AI and start creating">
      <form onSubmit={handleSubmit} className={styles.form}>
        {errors.general && <div className={styles.errorMessage}>{errors.general}</div>}
        
        {registerMutation.isSuccess && (
          <div className={styles.successMessage}>Account created! Redirecting...</div>
        )}

        <FormField
          label="Full Name"
          type="text"
          placeholder="John Doe"
          value={name}
          onChange={(e) => setName(e.target.value)}
          error={errors.name}
          disabled={registerMutation.isPending}
        />

        <FormField
          label="Email"
          type="email"
          placeholder="your@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
          disabled={registerMutation.isPending}
        />

        <FormField
          label="Password"
          type="password"
          placeholder="Create a strong password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
          disabled={registerMutation.isPending}
        />

        <FormField
          label="Confirm Password"
          type="password"
          placeholder="Confirm your password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          error={errors.confirmPassword}
          disabled={registerMutation.isPending}
        />

        <Button
          type="submit"
          variant="primary"
          size="large"
          fullWidth
          isLoading={registerMutation.isPending}
        >
          Create Account
        </Button>

        <div className={styles.footer}>
          Already have an account?{' '}
          <Link href="/login" className={styles.link}>
            Sign in
          </Link>
        </div>
      </form>
    </AuthCard>
  );
};
