import Link from 'next/link';
import styles from './HomeCTA.module.scss';

export const HomeCTA: React.FC = () => {
  return (
    <section className={styles.cta}>
      <div className={styles.glow} />
      
      <div className={styles.container}>
        <div className={styles.content}>
          <h2 className={styles.headline}>
            Ready to Bring Your Stories to Life?
          </h2>
          
          <p className={styles.description}>
            Join thousands of creators who are already using AI to craft amazing narratives.
            Start your journey today—no credit card required.
          </p>

          <Link href="/signup" className={styles.button}>
            Get Started for Free
          </Link>
        </div>
      </div>
    </section>
  );
};
