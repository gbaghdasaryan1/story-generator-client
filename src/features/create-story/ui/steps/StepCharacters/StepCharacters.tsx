import { useCreateStoryStore } from '../../../model/createStory.store';
import { Input } from '@/shared/ui/Input';
import { Button } from '@/shared/ui/Button';
import styles from './StepCharacters.module.scss';

export const StepCharacters: React.FC = () => {
  const { characters, addCharacter, removeCharacter, updateCharacter } =
    useCreateStoryStore();

  return (
    <div className={styles.step}>
      <div className={styles.header}>
        <div>
          <h2 className={styles.title}>Characters</h2>
          <p className={styles.description}>
            Add the main characters that will appear in your story
          </p>
        </div>
        <Button
          type="button"
          variant="primary"
          onClick={addCharacter}
        >
          + Add Character
        </Button>
      </div>

      {characters.length === 0 ? (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>👥</div>
          <h3 className={styles.emptyTitle}>No characters yet</h3>
          <p className={styles.emptyText}>
            Click &quot;Add Character&quot; to start building your cast
          </p>
        </div>
      ) : (
        <div className={styles.charactersList}>
          {characters.map((character: { id: string; name: string; role: string; description: string }, index: number) => (
            <div key={character.id} className={styles.characterCard}>
              <div className={styles.characterHeader}>
                <span className={styles.characterNumber}>
                  Character {index + 1}
                </span>
                <button
                  type="button"
                  onClick={() => removeCharacter(character.id)}
                  className={styles.removeButton}
                  aria-label="Remove character"
                >
                  ✕
                </button>
              </div>

              <div className={styles.characterForm}>
                <div className={styles.field}>
                  <label
                    htmlFor={`char-name-${character.id}`}
                    className={styles.label}
                  >
                    Name <span className={styles.required}>*</span>
                  </label>
                  <Input
                    id={`char-name-${character.id}`}
                    type="text"
                    value={character.name}
                    onChange={(e) =>
                      updateCharacter(character.id, { name: e.target.value })
                    }
                    placeholder="e.g., John Smith"
                  />
                </div>

                <div className={styles.field}>
                  <label
                    htmlFor={`char-role-${character.id}`}
                    className={styles.label}
                  >
                    Role <span className={styles.required}>*</span>
                  </label>
                  <Input
                    id={`char-role-${character.id}`}
                    type="text"
                    value={character.role}
                    onChange={(e) =>
                      updateCharacter(character.id, { role: e.target.value })
                    }
                    placeholder="e.g., Protagonist, Villain, Mentor"
                  />
                </div>

                <div className={styles.field}>
                  <label
                    htmlFor={`char-desc-${character.id}`}
                    className={styles.label}
                  >
                    Description <span className={styles.required}>*</span>
                  </label>
                  <textarea
                    id={`char-desc-${character.id}`}
                    value={character.description}
                    onChange={(e) =>
                      updateCharacter(character.id, {
                        description: e.target.value,
                      })
                    }
                    placeholder="Describe the character's personality, background, and motivations..."
                    className={styles.textarea}
                    rows={4}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
