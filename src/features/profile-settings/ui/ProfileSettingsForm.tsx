import { useState } from 'react';
import { useAuthStore } from '@/features/auth/model/auth.store';
import { useThemeStore } from '@/shared/config/theme.store';
import { Input } from '@/shared/ui/Input';
import { Button } from '@/shared/ui/Button';
import styles from './ProfileSettingsForm.module.scss';

export const ProfileSettingsForm: React.FC = () => {
  const { user, updateProfile } = useAuthStore();
  const { theme, toggleTheme } = useThemeStore();

  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
  });
  
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
    setSuccessMessage('');
  };

  const validate = (): boolean => {
    const newErrors: { name?: string; email?: string } = {};

    if (!formData.name) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    setIsLoading(true);
    setSuccessMessage('');

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      
      updateProfile({
        name: formData.name,
        email: formData.email,
      });

      setSuccessMessage('Profile updated successfully!');
    } catch {
      setErrors({ email: 'Failed to update profile. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteAccount = () => {
    if (window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      // Simulate account deletion
      alert('Account deletion would be processed here');
    }
  };

  return (
    <div className={styles.profileSettings}>
      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Personal Information</h2>
        <p className={styles.sectionDescription}>
          Update your personal information and email address.
        </p>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label htmlFor="name" className={styles.label}>
              Full Name
            </label>
            <Input
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              error={errors.name}
              placeholder="Enter your full name"
              disabled={isLoading}
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="email" className={styles.label}>
              Email Address
            </label>
            <Input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              error={errors.email}
              placeholder="Enter your email"
              disabled={isLoading}
            />
          </div>

          {successMessage && (
            <div className={styles.successMessage}>{successMessage}</div>
          )}

          <Button
            type="submit"
            variant="primary"
            fullWidth
            isLoading={isLoading}
          >
            Save Changes
          </Button>
        </form>
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Appearance</h2>
        <p className={styles.sectionDescription}>
          Customize how the application looks on your device.
        </p>

        <div className={styles.themeToggle}>
          <div className={styles.themeInfo}>
            <span className={styles.themeLabel}>Theme</span>
            <span className={styles.themeValue}>
              {theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
            </span>
          </div>
          <Button
            type="button"
            variant="outline"
            onClick={toggleTheme}
          >
            Switch to {theme === 'dark' ? 'Light' : 'Dark'} Mode
          </Button>
        </div>
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Danger Zone</h2>
        <p className={styles.sectionDescription}>
          Once you delete your account, there is no going back.
        </p>

        <Button
          type="button"
          variant="outline"
          onClick={handleDeleteAccount}
          className={styles.dangerButton}
        >
          Delete Account
        </Button>
      </div>
    </div>
  );
};
