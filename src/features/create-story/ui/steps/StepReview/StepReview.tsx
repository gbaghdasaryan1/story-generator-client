import { useCreateStoryStore } from '../../../model/createStory.store';
import { Button } from '@/shared/ui/Button';
import styles from './StepReview.module.scss';

const GENRE_LABELS: Record<string, string> = {
  fantasy: 'Fantasy',
  'sci-fi': 'Sci-Fi',
  mystery: 'Mystery',
  romance: 'Romance',
  thriller: 'Thriller',
  horror: 'Horror',
  adventure: 'Adventure',
};

const TONE_LABELS: Record<string, string> = {
  light: 'Light',
  serious: 'Serious',
  humorous: 'Humorous',
  dark: 'Dark',
  inspirational: 'Inspirational',
};

const LENGTH_LABELS: Record<string, string> = {
  short: 'Short (1-5 chapters)',
  medium: 'Medium (6-15 chapters)',
  long: 'Long (16+ chapters)',
};

interface StepReviewProps {
  onGenerate: () => void;
  isGenerating: boolean;
}

export const StepReview: React.FC<StepReviewProps> = ({
  onGenerate,
  isGenerating,
}) => {
  const { title, genre, tone, length, chaptersCount, characters, goToStep } =
    useCreateStoryStore();

  return (
    <div className={styles.step}>
      <h2 className={styles.title}>Review & Generate</h2>
      <p className={styles.description}>
        Review your story details before generating
      </p>

      <div className={styles.sections}>
        {/* Basic Info Section */}
        <div className={styles.section}>
          <div className={styles.sectionHeader}>
            <h3 className={styles.sectionTitle}>Basic Information</h3>
            <button
              type="button"
              onClick={() => goToStep(1)}
              className={styles.editButton}
            >
              Edit
            </button>
          </div>
          <div className={styles.reviewGrid}>
            <div className={styles.reviewItem}>
              <span className={styles.reviewLabel}>Title</span>
              <span className={styles.reviewValue}>{title}</span>
            </div>
            <div className={styles.reviewItem}>
              <span className={styles.reviewLabel}>Genre</span>
              <span className={styles.reviewValue}>
                {GENRE_LABELS[genre] || '-'}
              </span>
            </div>
            <div className={styles.reviewItem}>
              <span className={styles.reviewLabel}>Tone</span>
              <span className={styles.reviewValue}>
                {TONE_LABELS[tone] || '-'}
              </span>
            </div>
            <div className={styles.reviewItem}>
              <span className={styles.reviewLabel}>Length</span>
              <span className={styles.reviewValue}>
                {LENGTH_LABELS[length] || '-'}
              </span>
            </div>
            <div className={styles.reviewItem}>
              <span className={styles.reviewLabel}>Chapters</span>
              <span className={styles.reviewValue}>{chaptersCount}</span>
            </div>
          </div>
        </div>

        {/* Characters Section */}
        <div className={styles.section}>
          <div className={styles.sectionHeader}>
            <h3 className={styles.sectionTitle}>
              Characters ({characters.length})
            </h3>
            <button
              type="button"
              onClick={() => goToStep(2)}
              className={styles.editButton}
            >
              Edit
            </button>
          </div>

          {characters.length === 0 ? (
            <p className={styles.noCharacters}>
              No characters added. Your story will be generated without
              predefined characters.
            </p>
          ) : (
            <div className={styles.charactersList}>
              {characters.map((character: { id: string; name: string; role: string; description: string }, index: number) => (
                <div key={character.id} className={styles.characterCard}>
                  <div className={styles.characterHeader}>
                    <span className={styles.characterNumber}>
                      Character {index + 1}
                    </span>
                    <span className={styles.characterRole}>
                      {character.role || 'No role'}
                    </span>
                  </div>
                  <p className={styles.characterName}>
                    {character.name || 'Unnamed'}
                  </p>
                  <p className={styles.characterDescription}>
                    {character.description || 'No description'}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className={styles.generateSection}>
        <Button
          type="button"
          variant="primary"
          fullWidth
          onClick={onGenerate}
          isLoading={isGenerating}
          disabled={isGenerating}
        >
          {isGenerating ? 'Generating Story...' : 'Generate Story'}
        </Button>
      </div>
    </div>
  );
};
