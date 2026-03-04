import React from 'react';
import { useRouter } from 'next/router';
import { useDeleteStory } from '@/features/delete-story';
import styles from './StoriesGrid.module.scss';
import { Story } from '@/shared/types';

interface StoriesGridProps {
  stories: Story[];
  isLoading: boolean;
}

export const StoriesGrid: React.FC<StoriesGridProps> = ({ stories, isLoading }) => {
  const router = useRouter();
  const deleteMutation = useDeleteStory();

  const handleCardClick = (id: string) => {
    router.push(`/stories/${id}`);
  };

  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    
    if (window.confirm('Are you sure you want to delete this story?')) {
      deleteMutation.mutate(id);
    }
  };

  const getStatusColor = (status: Story['status']) => {
    switch (status as string) {
      case 'completed':
        return styles.statusCompleted;
      case 'generating':
        return styles.statusGenerating;
      case 'draft':
        return styles.statusDraft;
      case 'error':
        return styles.statusError;
      default:
        return '';
    }
  };

  const formatDate = (date: Date | string) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  if (isLoading) {
    return (
      <div className={styles.grid}>
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className={styles.skeleton}>
            <div className={styles.skeletonHeader} />
            <div className={styles.skeletonBody}>
              <div className={styles.skeletonLine} />
              <div className={styles.skeletonLine} />
            </div>
            <div className={styles.skeletonFooter} />
          </div>
        ))}
      </div>
    );
  }

  console.log(stories);
  

  if (stories.length === 0) {
    return (
      <div className={styles.empty}>
        <div className={styles.emptyIcon}>📚</div>
        <h3 className={styles.emptyTitle}>No stories found</h3>
        <p className={styles.emptyDescription}>
          Start creating your first AI-powered story or adjust your filters.
        </p>
        <button
          className={styles.emptyButton}
          onClick={() => router.push('/stories/create')}
        >
          Create Your First Story
        </button>
      </div>
    );
  }

  console.log(stories);
  

  return (
    <div className={styles.grid}>
      {stories.map((story) => (
        <div
          key={story.id}
          className={styles.card}
          onClick={() => handleCardClick(story.id)}
        >
          <div className={styles.cardHeader}>
            <h3 className={styles.cardTitle}>{story.title}</h3>
            <button
              className={styles.deleteButton}
              onClick={(e) => handleDelete(e, story.id)}
              disabled={deleteMutation.isPending}
            >
              ×
            </button>
          </div>

          <div className={styles.cardBody}>
            <div className={styles.cardMeta}>
              <span className={`${styles.statusBadge} ${getStatusColor(story.status)}`}>
                {story.status}
              </span>
            </div>

            <p className={styles.wordCount}>
              {story.viewsCount.toLocaleString()} views
            </p>
          </div>

          <div className={styles.cardFooter}>
            <span className={styles.date}>
              Updated {formatDate(story.updatedAt)}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};
