import Link from 'next/link';
import { useRouter } from 'next/router';
import { Button } from '@/shared/ui/Button';
import styles from './MarketingHeader.module.scss';

const NAV_LINKS = [
  { href: '/how-it-works', label: 'How It Works' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export const MarketingHeader: React.FC = () => {
  const router = useRouter();

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoIcon}>✨</span>
          <span className={styles.logoText}>Story AI</span>
        </Link>

        <nav className={styles.nav}>
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`${styles.navLink} ${
                router.pathname === link.href ? styles.active : ''
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className={styles.actions}>
          <Button
            type="button"
            variant="outline"
            onClick={() => router.push('/login')}
          >
            Login
          </Button>
          <Button
            type="button"
            variant="primary"
            onClick={() => router.push('/register')}
          >
            Start Creating
          </Button>
        </div>
      </div>
    </header>
  );
};
