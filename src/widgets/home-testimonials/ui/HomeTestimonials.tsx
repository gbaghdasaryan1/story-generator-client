import styles from './HomeTestimonials.module.scss';

const TESTIMONIALS = [
  {
    quote:
      "Story AI transformed how I approach creative writing. What used to take weeks now takes hours.",
    author: 'Sarah Mitchell',
    role: 'Author & Content Creator',
    avatar: '👩‍💻',
  },
  {
    quote:
      "The best AI storytelling tool I've used. It actually understands narrative structure and character development.",
    author: 'James Chen',
    role: 'Game Developer',
    avatar: '👨‍🎨',
  },
  {
    quote:
      "I use Story AI for my students to help them overcome writer's block. It's been a game-changer.",
    author: 'Dr. Emily Rodriguez',
    role: 'Creative Writing Professor',
    avatar: '👩‍🏫',
  },
];

export const HomeTestimonials: React.FC = () => {
  return (
    <section className={styles.testimonials}>
      <div className={styles.container}>
        <h2 className={styles.title}>
          Loved by <span className={styles.highlight}>Creators</span>
        </h2>
        <p className={styles.description}>
          Join thousands of storytellers bringing their ideas to life
        </p>

        <div className={styles.grid}>
          {TESTIMONIALS.map((testimonial) => (
            <div key={testimonial.author} className={styles.card}>
              <div className={styles.quote}>&quot;{testimonial.quote}&quot;</div>
              <div className={styles.author}>
                <div className={styles.avatar}>{testimonial.avatar}</div>
                <div className={styles.info}>
                  <div className={styles.name}>{testimonial.author}</div>
                  <div className={styles.role}>{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
