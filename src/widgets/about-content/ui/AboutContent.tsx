import styles from './AboutContent.module.scss';

export const AboutContent: React.FC = () => {
  return (
    <section className={styles.about}>
      <div className={styles.container}>
        <div className={styles.hero}>
          <h1 className={styles.title}>
            Our <span className={styles.highlight}>Mission</span>
          </h1>
          <p className={styles.subtitle}>
            Democratizing storytelling through the power of artificial
            intelligence
          </p>
        </div>

        <div className={styles.sections}>
          <div className={styles.section}>
            <div className={styles.sectionIcon}>🎯</div>
            <h2 className={styles.sectionTitle}>Our Mission</h2>
            <p className={styles.sectionText}>
              We believe everyone has stories to tell. Story AI was created to
              break down the barriers between imagination and creation. By
              combining cutting-edge AI with intuitive design, we&apos;re making
              professional storytelling accessible to everyone—from aspiring
              novelists to content creators, educators to game developers.
            </p>
          </div>

          <div className={styles.section}>
            <div className={styles.sectionIcon}>✨</div>
            <h2 className={styles.sectionTitle}>Our Vision</h2>
            <p className={styles.sectionText}>
              We envision a world where technology amplifies human creativity
              rather than replacing it. Story AI is your creative partner—
              helping you explore ideas, overcome writer&apos;s block, and bring
              your narratives to life faster than ever before. We&apos;re not
              just building a tool; we&apos;re nurturing a community of
              storytellers.
            </p>
          </div>

          <div className={styles.section}>
            <div className={styles.sectionIcon}>🚀</div>
            <h2 className={styles.sectionTitle}>Our Journey</h2>
            <p className={styles.sectionText}>
              Started in 2024 by a team of writers, developers, and AI
              researchers, Story AI was born from frustration with the creative
              process. We knew AI could help, but existing tools were clunky,
              impersonal, and limiting. So we built something better—a platform
              that respects your vision while accelerating your workflow.
            </p>
          </div>

          <div className={styles.section}>
            <div className={styles.sectionIcon}>💡</div>
            <h2 className={styles.sectionTitle}>Why Choose Us</h2>
            <p className={styles.sectionText}>
              Unlike generic AI writing tools, Story AI is purpose-built for
              narrative creation. We understand story structure, character
              development, and genre conventions. Our AI is trained on the
              finest literature, ensuring your stories aren&apos;t just
              coherent—they&apos;re compelling. With Story AI, you&apos;re not
              just generating text; you&apos;re crafting experiences.
            </p>
          </div>
        </div>

        <div className={styles.values}>
          <h2 className={styles.valuesTitle}>Our Values</h2>
          <div className={styles.valueGrid}>
            <div className={styles.value}>
              <h3 className={styles.valueName}>Creativity First</h3>
              <p className={styles.valueDescription}>
                Technology serves the creator, never the other way around.
              </p>
            </div>
            <div className={styles.value}>
              <h3 className={styles.valueName}>Quality Always</h3>
              <p className={styles.valueDescription}>
                Every generated story meets our high standards for coherence
                and engagement.
              </p>
            </div>
            <div className={styles.value}>
              <h3 className={styles.valueName}>User-Centric</h3>
              <p className={styles.valueDescription}>
                Your feedback shapes our roadmap. We build what you need.
              </p>
            </div>
            <div className={styles.value}>
              <h3 className={styles.valueName}>Ethical AI</h3>
              <p className={styles.valueDescription}>
                Responsible development with respect for copyright and
                creativity.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
