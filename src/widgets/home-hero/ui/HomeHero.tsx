import Link from 'next/link';
import { motion } from 'framer-motion';
import { staggerContainerVariants, staggerItemVariants } from '@/shared/lib/animations';
import styles from './HomeHero.module.scss';

export const HomeHero: React.FC = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.glow} />
      
      <motion.div 
        className={styles.container}
        initial="initial"
        animate="animate"
        variants={staggerContainerVariants}
      >
        <div className={styles.content}>
          <motion.h1 className={styles.headline} variants={staggerItemVariants}>
            Turn Ideas Into Stories
            <br />
            <span className={styles.gradient}>With AI</span>
          </motion.h1>
          
          <motion.p className={styles.subheadline} variants={staggerItemVariants}>
            Build worlds. Create characters. Generate engaging stories.
            <br />
            Powered by cutting-edge AI technology for storytellers and creators.
          </motion.p>

          <motion.div className={styles.actions} variants={staggerItemVariants}>
            <Link href="/register" className={styles.primaryButton}>
              Start Creating
            </Link>
            <Link href="/how-it-works" className={styles.secondaryButton}>
              See How It Works
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};
