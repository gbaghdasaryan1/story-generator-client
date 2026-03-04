import { ReactNode } from 'react';
import styles from './AuthCard.module.scss';

interface AuthCardProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
}

export const AuthCard: React.FC<AuthCardProps> = ({ title, subtitle, children }) => {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h1 className={styles.title}>{title}</h1>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      </div>
      <div className={styles.content}>{children}</div>
    </div>
  );
};
