import { ReactNode } from 'react';
import Link from 'next/link';
import styles from './AuthLayout.module.scss';

interface AuthLayoutProps {
  children: ReactNode;
}

export const AuthLayout: React.FC<AuthLayoutProps> = ({ children }) => {
  return (
    <div className={styles.layout}>
      <div className={styles.glow} />
      
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoIcon}>✨</span>
          <span className={styles.logoText}>Story AI</span>
        </Link>

        <div className={styles.content}>{children}</div>

        <footer className={styles.footer}>
          <p className={styles.footerText}>© 2026 Story AI. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
};
