import { Button } from '@/shared/ui/Button';
import { useRouter } from 'next/router';
import styles from './PricingCards.module.scss';

const PLANS = [
  {
    name: 'Starter',
    price: '$9',
    period: '/month',
    description: 'Perfect for trying out Story AI',
    features: [
      '10 stories per month',
      'Up to 5 chapters per story',
      'Basic character creation',
      'Standard generation speed',
      'Email support',
    ],
    cta: 'Start Free Trial',
    featured: false,
  },
  {
    name: 'Pro',
    price: '$29',
    period: '/month',
    description: 'For serious storytellers',
    features: [
      'Unlimited stories',
      'Up to 50 chapters per story',
      'Advanced character creation',
      'Priority generation speed',
      'Advanced editing tools',
      'Priority support',
      'Export in multiple formats',
    ],
    cta: 'Start Pro Trial',
    featured: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'For teams and organizations',
    features: [
      'Everything in Pro',
      'Custom story lengths',
      'API access',
      'Team collaboration',
      'Dedicated account manager',
      'Custom integrations',
      'SLA guarantee',
    ],
    cta: 'Contact Sales',
    featured: false,
  },
];

export const PricingCards: React.FC = () => {
  const router = useRouter();

  return (
    <section className={styles.pricing}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>
            Choose Your <span className={styles.highlight}>Plan</span>
          </h2>
          <p className={styles.description}>
            Start free, upgrade when you need more. All plans include 14-day
            free trial.
          </p>
        </div>

        <div className={styles.cards}>
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`${styles.card} ${
                plan.featured ? styles.featured : ''
              }`}
            >
              {plan.featured && (
                <div className={styles.badge}>Most Popular</div>
              )}

              <div className={styles.cardHeader}>
                <h3 className={styles.planName}>{plan.name}</h3>
                <div className={styles.price}>
                  <span className={styles.priceAmount}>{plan.price}</span>
                  <span className={styles.pricePeriod}>{plan.period}</span>
                </div>
                <p className={styles.planDescription}>{plan.description}</p>
              </div>

              <ul className={styles.features}>
                {plan.features.map((feature) => (
                  <li key={feature} className={styles.feature}>
                    <span className={styles.checkIcon}>✓</span>
                    {feature}
                  </li>
                ))}
              </ul>

              <Button
                type="button"
                variant={plan.featured ? 'primary' : 'outline'}
                fullWidth
                onClick={() => router.push('/register')}
              >
                {plan.cta}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
