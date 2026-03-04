import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { storyApi } from '@/entities/story';
import { Button } from '@/shared/ui';
import styles from './DashboardOverview.module.scss';
import { StoryStatus } from '@/shared/types';

export const DashboardOverview: React.FC = () => {
  // Fetch user stories
  const { data, isLoading } = useQuery({
    queryKey: ['stories'],
    queryFn: () => storyApi.getStories({ page: 1, limit: 100 }),
  });

  const stories = data?.data || [];
  const meta = data?.meta;

  if (isLoading) {
    return (
      <div className={styles.loading}>
        <div className={styles.spinner} />
        <p>Loading your stories...</p>
      </div>
    );
  }

  return (
    <div className={styles.dashboard}>
      {/* Stats Section */}
      <div className={styles.stats}>
        <div className={styles.statCard}>
          <div className={styles.statIcon}>📚</div>
          <div className={styles.statContent}>
            <div className={styles.statValue}>{stories.length}</div>
            <div className={styles.statLabel}>Total Stories</div>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon}>✨</div>
          <div className={styles.statContent}>
            <div className={styles.statValue}>
              {stories.filter((s) => s.status === StoryStatus.PUBLIC).length}
            </div>
            <div className={styles.statLabel}>Published</div>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon}>📝</div>
          <div className={styles.statContent}>
            <div className={styles.statValue}>
              {stories.filter((s) => s.status === StoryStatus.DRAFT).length}
            </div>
            <div className={styles.statLabel}>Drafts</div>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon}>⏳</div>
          <div className={styles.statContent}>
            <div className={styles.statValue}>
              {stories.filter((s) => s.status === StoryStatus.GENERATING).length}
            </div>
            <div className={styles.statLabel}>Generating</div>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon}>👁️</div>
          <div className={styles.statContent}>
            <div className={styles.statValue}>
              {stories.reduce((sum, s) => sum + s.viewsCount, 0)}
            </div>
            <div className={styles.statLabel}>Total Views</div>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon}>❤️</div>
          <div className={styles.statContent}>
            <div className={styles.statValue}>
              {stories.reduce((sum, s) => sum + s.likesCount, 0)}
            </div>
            <div className={styles.statLabel}>Total Likes</div>
          </div>
        </div>
      </div>

      {/* Action Section */}
      <div className={styles.actionSection}>
        <div>
          <h2 className={styles.sectionTitle}>Your Stories</h2>
          {meta && (
            <p className={styles.sectionSubtitle}>
              Showing {stories.length} of {meta.total} {meta.total === 1 ? 'story' : 'stories'}
            </p>
          )}
        </div>
        <Link href="/stories/create">
          <Button variant="primary" size="medium">
            ✨ Create New Story
          </Button>
        </Link>
      </div>

      {/* Stories List */}
      {stories.length > 0 ? (
        <div className={styles.storiesList}>
          {stories.map((story) => (
            <Link key={story.id} href={`/stories/${story.id}`} className={styles.storyCard}>
              <div className={styles.storyHeader}>
                <h3 className={styles.storyTitle}>{story.title}</h3>
                <span className={`${styles.statusBadge} ${styles[story.status]}`}>
                  {story.status}
                </span>
              </div>
              {story.description && (
                <p className={styles.storyDescription}>
                  {story.description.length > 150
                    ? story.description.substring(0, 150) + '...'
                    : story.description}
                </p>
              )}
              <div className={styles.storyMeta}>
                {story.chapters && story.chapters.length > 0 && (
                  <span className={styles.metaItem}>
                    📖 {story.chapters.length} {story.chapters.length === 1 ? 'chapter' : 'chapters'}
                  </span>
                )}
                <span className={styles.metaItem}>
                  👁️ {story.viewsCount} views
                </span>
                <span className={styles.metaItem}>
                  ❤️ {story.likesCount} likes
                </span>
              </div>
              <div className={styles.storyFooter}>
                <span className={styles.storyDate}>
                  Created: {new Date(story.createdAt).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </span>
                <span className={styles.storyDate}>
                  Updated: {new Date(story.updatedAt).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>📝</div>
          <h3 className={styles.emptyTitle}>No stories yet</h3>
          <p className={styles.emptyDescription}>
            Create your first story and bring your ideas to life with AI
          </p>
          <Link href="/stories/create">
            <Button variant="primary" size="large">
              Create Your First Story
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
};
