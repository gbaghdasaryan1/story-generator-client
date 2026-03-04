import React from 'react';
import Link from 'next/link';
import { PublicStory } from '@/shared/types';
import { Card, CardBody } from '../Card';
import styles from './StoryCard.module.scss';

export interface StoryCardProps {
  story: PublicStory;
  onLike?: () => void;
  onBookmark?: () => void;
  isLiked?: boolean;
  isBookmarked?: boolean;
  href?: string;
}

export const StoryCard: React.FC<StoryCardProps> = ({
  story,
  onLike,
  onBookmark,
  isLiked,
  isBookmarked,
  href,
}) => {
  const cardContent = (
    <Card hover className={styles.card}>
      {story.coverImage && (
        <div className={styles.cover}>
          <img src={story.coverImage} alt={story.title} />
        </div>
      )}
      
      <CardBody>
        <div className={styles.genre}>{story.genre}</div>
        <h3 className={styles.title}>{story.title}</h3>
        <p className={styles.excerpt}>{story.excerpt}</p>
        
        <div className={styles.author}>
          {story.author?.avatar && (
            <img src={story.author.avatar} alt={story.author.username || story.author.name} className={styles.avatar} />
          )}
          <span>by {story.author?.username || story.author?.name || 'Unknown'}</span>
        </div>
        
        <div className={styles.stats}>
          <button
            className={`${styles.statButton} ${isLiked ? styles.active : ''}`}
            onClick={(e) => {
              e.preventDefault();
              onLike?.();
            }}
            title={isLiked ? 'Unlike' : 'Like'}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path
                d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
                fill={isLiked ? 'currentColor' : 'none'}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>{story.stats?.likes || 0}</span>
          </button>
          
          <button
            className={`${styles.statButton} ${isBookmarked ? styles.active : ''}`}
            onClick={(e) => {
              e.preventDefault();
              onBookmark?.();
            }}
            title={isBookmarked ? 'Remove bookmark' : 'Bookmark'}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path
                d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"
                fill={isBookmarked ? 'currentColor' : 'none'}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>{story.stats?.bookmarks || 0}</span>
          </button>
          
          <div className={styles.stat}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path
                d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="12" cy="12" r="3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>{story.stats?.views || 0}</span>
          </div>
          
          <div className={styles.stat}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path
                d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>{story.stats?.chapters || 0}</span>
          </div>
        </div>
      </CardBody>
    </Card>
  );

  if (href) {
    return <Link href={href}>{cardContent}</Link>;
  }

  return cardContent;
};
