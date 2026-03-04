import { ScrollReveal } from '@/shared/lib/ScrollReveal';
import styles from './HomeFeatures.module.scss';

interface Feature {
  icon: string;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: '🧠',
    title: 'Smart Story Engine',
    description: 'Advanced AI algorithms that understand narrative structure, pacing, and character development to craft compelling stories.',
  },
  {
    icon: '👥',
    title: 'Character Consistency',
    description: 'Maintain character personalities, relationships, and growth across your entire story with intelligent context tracking.',
  },
  {
    icon: '📚',
    title: 'Structured Chapter Generation',
    description: 'Generate well-organized chapters with coherent plot progression, smooth transitions, and engaging content.',
  },
];

export const HomeFeatures: React.FC = () => {
  return (
    <section className={styles.features}>
      <div className={styles.container}>
        <ScrollReveal>
          <div className={styles.header}>
            <h2 className={styles.title}>
              Why Choose <span className={styles.gradient}>Story AI</span>
            </h2>
            <p className={styles.subtitle}>
              Everything you need to transform your ideas into captivating narratives
            </p>
          </div>
        </ScrollReveal>

        <div className={styles.grid}>
          {features.map((feature, index) => (
            <ScrollReveal key={index}>
              <div className={styles.card}>
                <div className={styles.iconWrapper}>
                  <span className={styles.icon}>{feature.icon}</span>
                </div>
                <h3 className={styles.cardTitle}>{feature.title}</h3>
                <p className={styles.cardDescription}>{feature.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
