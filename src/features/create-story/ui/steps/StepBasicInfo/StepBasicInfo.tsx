import { Genre, Tone, Length } from '../../../model/createStory.types';
import { Input } from '@/shared/ui/Input';
import styles from './StepBasicInfo.module.scss';
import { useCreateStoryStore } from '@/features/create-story/model/createStory.store';

const GENRES: { value: Genre; label: string }[] = [
  { value: 'fantasy', label: 'Fantasy' },
  { value: 'sci-fi', label: 'Sci-Fi' },
  { value: 'mystery', label: 'Mystery' },
  { value: 'romance', label: 'Romance' },
  { value: 'thriller', label: 'Thriller' },
  { value: 'horror', label: 'Horror' },
  { value: 'adventure', label: 'Adventure' },
];

const TONES: { value: Tone; label: string }[] = [
  { value: 'light', label: 'Light' },
  { value: 'serious', label: 'Serious' },
  { value: 'humorous', label: 'Humorous' }, 
  { value: 'dark', label: 'Dark' },
  { value: 'inspirational', label: 'Inspirational' },
];

const LENGTHS: { value: Length; label: string; description: string }[] = [
  { value: 'short', label: 'Short', description: '1-5 chapters' },
  { value: 'medium', label: 'Medium', description: '6-15 chapters' },
  { value: 'long', label: 'Long', description: '16+ chapters' },
];
console.log("hello");

export const StepBasicInfo: React.FC = () => {
  const {
    title,
    genre,
    tone,
    length,
    chaptersCount,
    setTitle,
    setGenre,
    setTone,
    setLength,
    setChaptersCount,
  } = useCreateStoryStore();

  return (
    <div className={styles.step}>
      <h2 className={styles.title}>Basic Information</h2>
      <p className={styles.description}>
        Let&apos;s start with the fundamentals of your story
      </p>

      <div className={styles.form}>
        {/* Title */}
        <div className={styles.field}>
          <label htmlFor="title" className={styles.label}>
            Story Title <span className={styles.required}>*</span>
          </label>
          <Input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter your story title"
          />
        </div>

        {/* Genre */}
        <div className={styles.field}>
          <label htmlFor="genre" className={styles.label}>
            Genre <span className={styles.required}>*</span>
          </label>
          <select
            id="genre"
            value={genre}
            onChange={(e) => setGenre(e.target.value as Genre)}
            className={styles.select}
          >
            <option value="">Select a genre</option>
            {GENRES.map((g) => (
              <option key={g.value} value={g.value}>
                {g.label}
              </option>
            ))}
          </select>
        </div>

        {/* Tone */}
        <div className={styles.field}>
          <label htmlFor="tone" className={styles.label}>
            Tone <span className={styles.required}>*</span>
          </label>
          <select
            id="tone"
            value={tone}
            onChange={(e) => setTone(e.target.value as Tone)}
            className={styles.select}
          >
            <option value="">Select a tone</option>
            {TONES.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </div>

        {/* Length */}
        <div className={styles.field}>
          <label className={styles.label}>
            Length <span className={styles.required}>*</span>
          </label>
          <div className={styles.lengthOptions}>
            {LENGTHS.map((l) => (
              <button
                key={l.value}
                type="button"
                onClick={() => setLength(l.value)}
                className={`${styles.lengthOption} ${
                  length === l.value ? styles.selected : ''
                }`}
              >
                <span className={styles.lengthLabel}>{l.label}</span>
                <span className={styles.lengthDescription}>
                  {l.description}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Chapters Count */}
        <div className={styles.field}>
          <label htmlFor="chaptersCount" className={styles.label}>
            Number of Chapters <span className={styles.required}>*</span>
          </label>
          <Input
            id="chaptersCount"
            type="number"
            min={1}
            max={50}
            value={chaptersCount.toString()}
            onChange={(e) => setChaptersCount(Number(e.target.value))}
            placeholder="Enter number of chapters"
          />
          <span className={styles.hint}>Between 1 and 50 chapters</span>
        </div>
      </div>
    </div>
  );
};
