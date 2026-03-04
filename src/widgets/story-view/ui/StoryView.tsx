import { useMutation, useQuery } from '@tanstack/react-query';
import { useRouter } from 'next/router';
import { storyApi, useStoryStore } from '@/entities/story';
import { Button } from '@/shared/ui';
import styles from './StoryView.module.scss';

interface StoryViewProps {
  storyId: string;
}

export const StoryView: React.FC<StoryViewProps> = ({ storyId }) => {
  const router = useRouter();
  const updateStory = useStoryStore((state) => state.updateStory);

  console.log(storyId);
  

  // Fetch story data
  const { data: story, isLoading } = useQuery({
    queryKey: ['story', storyId],
    queryFn: () => storyApi.getStory(storyId),
    enabled: !!storyId,
  });

  // Regenerate mutation
  const regenerateMutation = useMutation({
    mutationFn: () => storyApi.generateStory(storyId),
    onSuccess: (data) => {
      updateStory({ id: data.id, title: data.title, status: 'completed' });
    },
  });

  const handleExport = () => {
    console.log(story, '<<<<');

    if (!story) return;

    // Export all chapters as text
    let exportContent = `${story.title}\n\n`;
    
    if (story.description) {
      exportContent += `${story.description}\n\n`;
    }
    
    if (story.chapters && story.chapters.length > 0) {
      story.chapters
        .sort((a, b) => a.chapterNumber - b.chapterNumber)
        .forEach((chapter) => {
          exportContent += `\n\n=== ${chapter.title} ===\n\n${chapter.content}\n\n`;
        });
    }

    const element = document.createElement('a');
    const file = new Blob([exportContent], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `${story.title}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  if (isLoading) {
    return (
      <div className={styles.loading}>
        <div className={styles.spinner} />
        <p>Loading story...</p>
      </div>
    );
  }

  if (!story) {
    return (
      <div className={styles.error}>
        <p>Story not found</p>
        <Button onClick={() => router.push('/dashboard')}>Back to Dashboard</Button>
      </div>
    );
  }

  return (
    <div className={styles.storyView}>
      {/* Story Header */}
      <div className={styles.header}>
        <button className={styles.backButton} onClick={() => router.push('/dashboard')}>
          ← Back to Stories
        </button>
        
        <div className={styles.headerContent}>
          <h1 className={styles.title}>{story.title}</h1>
          <div className={styles.metadata}>
            <span className={`${styles.statusBadge} ${styles[story.status]}`}>
              {story.status}
            </span>
            <span className={styles.date}>
              📅 {new Date(story.createdAt).toLocaleDateString('en-US', {
                month: 'long',
                day: 'numeric',
                year: 'numeric',
              })}
            </span>
            {story.chapters && story.chapters.length > 0 && (
              <span className={styles.stat}>
                📖 {story.chapters.length} {story.chapters.length === 1 ? 'Chapter' : 'Chapters'}
              </span>
            )}
            <span className={styles.stat}>
              👁️ {story.viewsCount} views
            </span>
          </div>
        </div>

        <div className={styles.actions}>
          <Button
            variant="secondary"
            size="medium"
            onClick={() => regenerateMutation.mutate()}
            isLoading={regenerateMutation.isPending}
            disabled={story.status === 'generating'}
          >
            🔄 Regenerate
          </Button>
          <Button variant="primary" size="medium" onClick={handleExport}>
            📥 Export
          </Button>
        </div>
      </div>

      {/* Story Content */}
      <div className={styles.content}>
        {story.description && (
          <div className={styles.descriptionCard}>
            <div className={styles.cardHeader}>
              <h2>📝 Synopsis</h2>
            </div>
            <p className={styles.description}>{story.description}</p>
          </div>
        )}

        {story.characters && (
          <div className={styles.charactersCard}>
            <div className={styles.cardHeader}>
              <h2>👥 Characters</h2>
            </div>
            <div className={styles.characterList}>
              {story.characters.protagonist && (
                <div className={styles.character}>
                  <div className={styles.characterIcon}>🦸</div>
                  <div className={styles.characterInfo}>
                    <h3>{story.characters.protagonist.name}</h3>
                    <span className={styles.characterRole}>
                      {story.characters.protagonist.role}
                    </span>
                    <p>{story.characters.protagonist.description}</p>
                  </div>
                </div>
              )}
              {story.characters.antagonist && (
                <div className={styles.character}>
                  <div className={styles.characterIcon}>🦹</div>
                  <div className={styles.characterInfo}>
                    <h3>{story.characters.antagonist.name}</h3>
                    <span className={styles.characterRole}>
                      {story.characters.antagonist.role}
                    </span>
                    <p>{story.characters.antagonist.description}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {story.outline && (
          <div className={styles.outlineCard}>
            <div className={styles.cardHeader}>
              <h2>📚 Story Outline</h2>
            </div>
            <div className={styles.actsList}>
              <div className={styles.act}>
                <div className={styles.actNumber}>Act I</div>
                <div className={styles.actContent}>
                  <h3>The Setup</h3>
                  <p>{story.outline.act1}</p>
                </div>
              </div>
              <div className={styles.act}>
                <div className={styles.actNumber}>Act II</div>
                <div className={styles.actContent}>
                  <h3>The Confrontation</h3>
                  <p>{story.outline.act2}</p>
                </div>
              </div>
              <div className={styles.act}>
                <div className={styles.actNumber}>Act III</div>
                <div className={styles.actContent}>
                  <h3>The Resolution</h3>
                  <p>{story.outline.act3}</p>
                </div>
              </div>
            </div>
            {story.outline.themes && story.outline.themes.length > 0 && (
              <div className={styles.themesSection}>
                <h3>🎭 Themes</h3>
                <div className={styles.themeList}>
                  {story.outline.themes.map((theme, index) => (
                    <span key={index} className={styles.theme}>
                      {theme}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {story.chapters && story.chapters.length > 0 ? (
          <div className={styles.chaptersCard}>
            <div className={styles.cardHeader}>
              <h2>📖 Chapters</h2>
              <span className={styles.chapterCount}>
                {story.chapters.length} {story.chapters.length === 1 ? 'chapter' : 'chapters'}
              </span>
            </div>
            <div className={styles.chaptersList}>
              {story.chapters
                .sort((a, b) => a.chapterNumber - b.chapterNumber)
                .map((chapter) => (
                  <div key={chapter.id} className={styles.chapter}>
                    <div className={styles.chapterHeader}>
                      <div className={styles.chapterNumber}>{chapter.chapterNumber}</div>
                      <h3 className={styles.chapterTitle}>{chapter.title}</h3>
                    </div>
                    <div className={styles.chapterContent}>
                      {chapter.content.split('\n\n').map((paragraph, index) => (
                        <p key={index} className={styles.paragraph}>
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        ) : (
          <div className={styles.emptyContent}>
            <div className={styles.emptyIcon}>✨</div>
            <h3>Story chapters are being generated</h3>
            <p>Your AI-powered story will appear here once generation is complete.</p>
          </div>
        )}
      </div>

      {regenerateMutation.isSuccess && (
        <div className={styles.successMessage}>
          ✓ Story regenerated successfully!
        </div>
      )}
    </div>
  );
};
