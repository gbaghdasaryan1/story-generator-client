import React, { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '../model/useAuth';
import { AuthCard, Button, FormField } from '@/shared/ui';
import styles from './AuthForms.module.scss';

export const LoginForm: React.FC = () => {
  const { login, isLoggingIn, loginError } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleGoogleLogin = () => {
    // Derive auth base URL from API URL, stripping trailing "/api" if present
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';
    const authBaseUrl = apiUrl.replace(/\/?api\/?$/, '');

    if (typeof window !== 'undefined') {
      window.location.href = `${authBaseUrl}/auth/google`;
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validate()) return;
    
    try {
      await login(formData);
    } catch (error) {
      console.error('Login failed:', error);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <AuthCard
      title="Welcome Back"
      subtitle="Sign in to continue your story journey"
    >
      <form onSubmit={handleSubmit} className={styles.form}>
        {loginError && (
          <div className={styles.error}>
            {(loginError as Error & { response?: { data?: { message?: string } } })?.response?.data?.message || 'Login failed. Please try again.'}
          </div>
        )}

        <FormField
          label="Email"
          error={errors.email}
          required
          type="email"
          name="email"
          placeholder="your@email.com"
          value={formData.email}
          onChange={handleChange}
          autoComplete="email"
          disabled={isLoggingIn}
        />

        <FormField
          label="Password"
          error={errors.password}
          required
          type="password"
          name="password"
          placeholder="••••••••"
          value={formData.password}
          onChange={handleChange}
          autoComplete="current-password"
          disabled={isLoggingIn}
        />

        <div className={styles.forgotPassword}>
          <Link href="/forgot-password">Forgot password?</Link>
        </div>

        <Button
          type="submit"
          variant="primary"
          fullWidth
          isLoading={isLoggingIn}
          loadingText="Signing in..."
        >
          Sign In
        </Button>

        <Button
          type="button"
          variant="secondary"
          fullWidth
          onClick={handleGoogleLogin}
          disabled={isLoggingIn}
        >
          Continue with Google
        </Button>

        <p className={styles.footer}>
          Don&apos;t have an account?{' '}
          <Link href="/register">Sign up</Link>
        </p>
      </form>
    </AuthCard>
  );
};
