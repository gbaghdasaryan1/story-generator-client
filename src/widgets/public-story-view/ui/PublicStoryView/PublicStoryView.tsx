import React from 'react';
import { useRouter } from 'next/router';
import Image from 'next/image';
import { useLikeStory } from '@/features/like-story';
import { useBookmarkStory } from '@/features/bookmark-story';
import styles from './PublicStoryView.module.scss';
import { PublicStory } from '@/shared/types';

interface PublicStoryViewProps {
  story: PublicStory;
}

export const PublicStoryView: React.FC<PublicStoryViewProps> = ({ story }) => {
  const router = useRouter();
  const likeMutation = useLikeStory();
  const bookmarkMutation = useBookmarkStory();

  const handleLike = () => {
    likeMutation.mutate({ storyId: story.id, isLiked: !!story.likesCount });
  };

  const handleBookmark = () => {
    // bookmarkMutation.mutate({ storyId: story.id, isBookmarked: story. ?? false });
  };

  const handleBack = () => {
    router.push('/explore');
  };

  const formatNumber = (num: number): string => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  return (
    <div className={styles.view}>
      <button className={styles.backButton} onClick={handleBack}>
        ← Back to Explore
      </button>

      <div className={styles.header}>
        {story.genre && (
          <div className={styles.meta}>
            <span className={styles.genreBadge}>{story.genre}</span>
          </div>
        )}

        <h1 className={styles.title}>{story.title}</h1>

        {story.author && (
          <div className={styles.author}>
            <div className={styles.authorAvatar}>
              {story.author.avatar ? (
                <Image 
                  src={story.author.avatar} 
                  alt={story.author.name || 'Author'}
                  width={48}
                  height={48}
                  style={{ objectFit: 'cover' }}
                />
              ) : (
                <div className={styles.authorInitial}>
                  {story.author.name?.charAt(0).toUpperCase() || 'A'}
                </div>
              )}
            </div>
            <div className={styles.authorInfo}>
              <span className={styles.authorName}>{story.author.name || 'Anonymous'}</span>
              <span className={styles.date}>
                {new Date(story.createdAt).toLocaleDateString('en-US', {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </span>
            </div>
          </div>
        )}

        <div className={styles.actions}>
          <button
            className={`${styles.actionButton} ${story.isLiked ? styles.liked : ''}`}
            onClick={handleLike}
            disabled={likeMutation.isPending}
          >
            <span className={styles.icon}>❤️</span>
            <span>{formatNumber(story.stats?.likes || 0)} Likes</span>
          </button>

          <button
            className={`${styles.actionButton} ${story.isBookmarked ? styles.bookmarked : ''}`}
            onClick={handleBookmark}
            disabled={bookmarkMutation.isPending}
          >
            <span className={styles.icon}>🔖</span>
            <span>{story.isBookmarked ? 'Bookmarked' : 'Bookmark'}</span>
          </button>

          <div className={styles.stat}>
            <span className={styles.icon}>👁️</span>
            <span>{formatNumber(story.stats?.views || 0)} Views</span>
          </div>

          {typeof story.rating === 'number' && story.rating > 0 && (
            <div className={styles.stat}>
              <span className={styles.icon}>⭐</span>
              <span>{(story.rating as number).toFixed(1)} ({story.totalRatings || 0})</span>
            </div>
          )}
        </div>
      </div>

      <div className={styles.content}>
        {story.chapters && story.chapters.length > 0 ? (
          <div className={styles.chapters}>
            {story.chapters.map((chapter) => (
              <div key={chapter.id} className={styles.chapter}>
                <h2 className={styles.chapterTitle}>{chapter.title}</h2>
                <div 
                  className={styles.chapterContent}
                  dangerouslySetInnerHTML={{ __html: chapter.content }}
                />
              </div>
            ))}
          </div>
        ) : story.content ? (
          <div 
            className={styles.storyContent}
            dangerouslySetInnerHTML={{ __html: story.content }}
          />
        ) : (
          <div className={styles.noContent}>
            <p>No content available</p>
          </div>
        )}
      </div>

      <div className={styles.footer}>
        <div className={styles.footerStats}>
          {typeof story.wordCount === 'number' && story.wordCount > 0 && (
            <span>{story.wordCount.toLocaleString()} words</span>
          )}
          {typeof story.wordCount === 'number' && story.wordCount > 0 && story.stats?.shares && <span>•</span>}
          {story.stats?.shares && <span>{formatNumber(story.stats.shares)} shares</span>}
        </div>
      </div>
    </div>
  );
};
