import { Button } from '@/shared/ui/Button';
import { useRouter } from 'next/router';
import { motion } from 'framer-motion';
import { ScrollReveal } from '@/shared/lib/ScrollReveal';
import { staggerContainerVariants, staggerItemVariants } from '@/shared/lib/animations';
import styles from './HowItWorksHero.module.scss';

export const HowItWorksHero: React.FC = () => {
  const router = useRouter();

  return (
    <section className={styles.hero}>
      <div className={styles.glow} />
      <div className={styles.container}>
        <motion.div 
          className={styles.content}
          initial="initial"
          animate="animate"
          variants={staggerContainerVariants}
        >
          <motion.h1 className={styles.title} variants={staggerItemVariants}>
            Create Amazing Stories in{' '}
            <span className={styles.highlight}>Three Simple Steps</span>
          </motion.h1>
          <motion.p className={styles.description} variants={staggerItemVariants}>
            Our AI-powered platform makes storytelling effortless. From idea to
            finished narrative in minutes.
          </motion.p>
        </motion.div>

        <div className={styles.steps}>
          <ScrollReveal>
            <div className={styles.step}>
              <div className={styles.stepNumber}>1</div>
              <div className={styles.stepContent}>
                <h3 className={styles.stepTitle}>Set Your Story Parameters</h3>
                <p className={styles.stepDescription}>
                  Choose your genre, tone, length, and define your characters.
                  Our intuitive wizard guides you through every detail.
                </p>
              </div>
            </div>
          </ScrollReveal>

          <div className={styles.stepConnector} />

          <ScrollReveal>
            <div className={styles.step}>
              <div className={styles.stepNumber}>2</div>
              <div className={styles.stepContent}>
                <h3 className={styles.stepTitle}>AI Generates Your Story</h3>
                <p className={styles.stepDescription}>
                  Our advanced AI analyzes your inputs and crafts a unique,
                  engaging narrative tailored to your specifications.
                </p>
              </div>
            </div>
          </ScrollReveal>

          <div className={styles.stepConnector} />

          <ScrollReveal>
            <div className={styles.step}>
              <div className={styles.stepNumber}>3</div>
              <div className={styles.stepContent}>
                <h3 className={styles.stepTitle}>Review & Refine</h3>
                <p className={styles.stepDescription}>
                  Read your generated story, regenerate sections, or export your
                  masterpiece. Full control at your fingertips.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>

        <div className={styles.cta}>
          <Button
            type="button"
            variant="primary"
            onClick={() => router.push('/register')}
          >
            Start Creating Stories
          </Button>
        </div>
      </div>
    </section>
  );
};
