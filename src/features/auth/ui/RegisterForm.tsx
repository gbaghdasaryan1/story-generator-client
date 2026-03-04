import React, { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '../model/useAuth';
import { AuthCard, Button, FormField } from '@/shared/ui';
import styles from './AuthForms.module.scss';

export const RegisterForm: React.FC = () => {
  const { register, isRegistering, registerError } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name) {
      newErrors.name = 'Name is required';
    } else if (formData.name.length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }
    
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validate()) return;
    
    try {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      console.log(formData);
      
      const { confirmPassword: _confirmPassword, ...registerData } = formData;
      await register({
        email: registerData.email,
        password: registerData.password,
        name: registerData.name,
      });
    } catch (error) {
      console.error('Registration failed:', error);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <AuthCard
      title="Create Account"
      subtitle="Join us to start creating amazing stories"
    >
      <form onSubmit={handleSubmit} className={styles.form}>
        {registerError && (
          <div className={styles.error}>
            {(registerError as Error & { response?: { data?: { message?: string } } })?.response?.data?.message || 'Registration failed. Please try again.'}
          </div>
        )}

        <FormField
          label="Name"
          error={errors.name}
          required
          type="text"
          name="name"
          placeholder="John Doe"
          value={formData.name}
          onChange={handleChange}
          autoComplete="name"
          disabled={isRegistering}
        />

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
          disabled={isRegistering}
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
          autoComplete="new-password"
          disabled={isRegistering}
        />

        <FormField
          label="Confirm Password"
          error={errors.confirmPassword}
          required
          type="password"
          name="confirmPassword"
          placeholder="••••••••"
          value={formData.confirmPassword}
          onChange={handleChange}
          autoComplete="new-password"
          disabled={isRegistering}
        />

        <Button
          type="submit"
          variant="primary"
          fullWidth
          isLoading={isRegistering}
          loadingText="Creating account..."
        >
          Create Account
        </Button>

        <p className={styles.footer}>
          Already have an account?{' '}
          <Link href="/login">Sign in</Link>
        </p>
      </form>
    </AuthCard>
  );
};
