import React from 'react';
import { useRouter } from 'next/router';
import Image from 'next/image';
import { PublicStory } from '@/entities/public-story';
import { useLikeStory } from '@/features/like-story';
import { useBookmarkStory } from '@/features/bookmark-story';
import styles from './PublicStoryGrid.module.scss';

interface PublicStoryGridProps {
  stories: PublicStory[];
  isLoading: boolean;
}

export const PublicStoryGrid: React.FC<PublicStoryGridProps> = ({ stories, isLoading }) => {
  const router = useRouter();
  const likeMutation = useLikeStory();
  const bookmarkMutation = useBookmarkStory();

  const handleCardClick = (id: string) => {
    router.push(`/explore/${id}`);
  };

  const handleLike = (e: React.MouseEvent, story: PublicStory) => {
    e.stopPropagation();
    likeMutation.mutate({ storyId: story.id, isLiked: story.isLiked ?? false });
  };

  const handleBookmark = (e: React.MouseEvent, story: PublicStory) => {
    e.stopPropagation();
    bookmarkMutation.mutate({ storyId: story.id, isBookmarked: story.isBookmarked ?? false });
  };

  const formatNumber = (num: number): string => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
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
        <div className={styles.emptyIcon}>🔍</div>
        <h3 className={styles.emptyTitle}>No stories found</h3>
        <p className={styles.emptyDescription}>
          Try adjusting your filters or check back later for new content.
        </p>
      </div>
    );
  }

  return (
    <div className={styles.grid}>
      {stories.map((story) => (
        <div
          key={story.id}
          className={styles.card}
          onClick={() => handleCardClick(story.id)}
        >
          <div className={styles.cardHeader}>
            <div className={styles.author}>
              <div className={styles.authorAvatar}>
                {story.author?.avatar ? (
                  <Image 
                    src={story.author.avatar} 
                    alt={story.author.name}
                    width={32}
                    height={32}
                    style={{ objectFit: 'cover' }}
                  />
                ) : (
                  <div className={styles.authorInitial}>
                    {story.author?.name.charAt(0).toUpperCase()}
                  </div>
                )}
              </div>
              <div className={styles.authorInfo}>
                <span className={styles.authorName}>{story.author?.name}</span>
              </div>
            </div>
            
            {story.status === 'featured' && (
              <span className={styles.featuredBadge}>⭐ Featured</span>
            )}
          </div>

          <div className={styles.cardBody}>
            <h3 className={styles.cardTitle}>{story.title}</h3>
            <p className={styles.cardExcerpt}>{story.excerpt}</p>

            <div className={styles.cardMeta}>
              <span className={styles.genreBadge}>{story.genre}</span>
              <span className={styles.wordCount}>
                {(story.wordCount ?? 0).toLocaleString()} words
              </span>
            </div>
          </div>

          <div className={styles.cardFooter}>
            <div className={styles.stats}>
              <button
                className={`${styles.statButton} ${story.isLiked ? styles.liked : ''}`}
                onClick={(e) => handleLike(e, story)}
                disabled={likeMutation.isPending}
              >
                <span className={styles.icon}>❤️</span>
                <span>{formatNumber(story.stats?.likes ?? 0)}</span>
              </button>

              <button
                className={`${styles.statButton} ${story.isBookmarked ? styles.bookmarked : ''}`}
                onClick={(e) => handleBookmark(e, story)}
                disabled={bookmarkMutation.isPending}
              >
                <span className={styles.icon}>🔖</span>
                <span>{formatNumber(story.stats?.bookmarks ?? 0)}</span>
              </button>

              <div className={styles.stat}>
                <span className={styles.icon}>👁️</span>
                <span>{formatNumber(story?.stats?.views ?? 0)}</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
