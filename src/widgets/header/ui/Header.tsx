import Link from 'next/link';
import { useThemeStore } from '@/shared/config/theme.store';
import styles from './Header.module.scss';

export const Header: React.FC = () => {
  const { theme, toggleTheme } = useThemeStore();

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoIcon}>✨</span>
          <span className={styles.logoText}>Story AI</span>
        </Link>

        <nav className={styles.nav}>
          <Link href="/" className={styles.navLink}>
            Home
          </Link>
          <Link href="/stories" className={styles.navLink}>
            Stories
          </Link>
        </nav>

        <button
          onClick={toggleTheme}
          className={styles.themeToggle}
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? (
            <span className={styles.icon}>☀️</span>
          ) : (
            <span className={styles.icon}>🌙</span>
          )}
        </button>
      </div>
    </header>
  );
};
