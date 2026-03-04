import styles from './PricingFAQ.module.scss';

const FAQS = [
  {
    question: 'Can I change plans at any time?',
    answer:
      'Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately.',
  },
  {
    question: 'What happens after my free trial?',
    answer:
      'You&apos;ll be charged for your selected plan. You can cancel anytime before the trial ends with no charges.',
  },
  {
    question: 'Do you offer refunds?',
    answer:
      'Yes, we offer a 30-day money-back guarantee on all paid plans. No questions asked.',
  },
  {
    question: 'Can I export my stories?',
    answer:
      'Pro and Enterprise plans include export functionality in PDF, DOCX, and TXT formats.',
  },
  {
    question: 'Is there a limit to story length?',
    answer:
      'Each plan has different chapter limits. Enterprise plans can be customized for unlimited length.',
  },
  {
    question: 'Do you offer team discounts?',
    answer:
      'Yes! Contact our sales team for custom pricing on 5+ seats.',
  },
];

export const PricingFAQ: React.FC = () => {
  return (
    <section className={styles.faq}>
      <div className={styles.container}>
        <h2 className={styles.title}>
          Frequently Asked <span className={styles.highlight}>Questions</span>
        </h2>

        <div className={styles.questions}>
          {FAQS.map((faq) => (
            <div key={faq.question} className={styles.item}>
              <h3 className={styles.question}>{faq.question}</h3>
              <p className={styles.answer}>{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
