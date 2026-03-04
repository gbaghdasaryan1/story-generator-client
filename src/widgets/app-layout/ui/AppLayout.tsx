import { ReactNode } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { ProtectedRoute } from '@/shared/lib';
import { useAuthStore } from '@/features/auth';
import styles from './AppLayout.module.scss';

interface AppLayoutProps {
  children: ReactNode;
  pageTitle?: string;
}

export const AppLayout: React.FC<AppLayoutProps> = ({ children, pageTitle }) => {
  const router = useRouter();
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const navLinks = [
    { href: '/dashboard', label: 'Dashboard', icon: '📊' },
    { href: '/stories/create', label: 'Create Story', icon: '✨' },
    { href: '/profile', label: 'Profile', icon: '👤' },
  ];

  return (
    <ProtectedRoute>
      <div className={styles.layout}>
        {/* Sidebar */}
        <aside className={styles.sidebar}>
          <div className={styles.sidebarContent}>
            <Link href="/dashboard" className={styles.logo}>
              <span className={styles.logoIcon}>✨</span>
              <span className={styles.logoText}>Story AI</span>
            </Link>

            <nav className={styles.nav}>
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`${styles.navLink} ${router.pathname === link.href ? styles.active : ''}`}
                >
                  <span className={styles.navIcon}>{link.icon}</span>
                  <span className={styles.navLabel}>{link.label}</span>
                </Link>
              ))}
            </nav>

            <button onClick={handleLogout} className={styles.logoutButton}>
              <span className={styles.navIcon}>🚪</span>
              <span className={styles.navLabel}>Logout</span>
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <div className={styles.main}>
          {/* Header */}
          <header className={styles.header}>
            <h1 className={styles.pageTitle}>{pageTitle || 'Dashboard'}</h1>
            <div className={styles.userInfo}>
              <div className={styles.avatar}>
                {user?.name?.charAt(0).toUpperCase() || 'U'}
              </div>
              <span className={styles.userName}>{user?.name}</span>
            </div>
          </header>

          {/* Content */}
          <div className={styles.content}>{children}</div>
        </div>
      </div>
    </ProtectedRoute>
  );
};
