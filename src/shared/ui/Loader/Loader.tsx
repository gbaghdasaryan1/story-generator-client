import React from 'react';
import styles from './Loader.module.scss';

export interface LoaderProps {
  size?: 'sm' | 'md' | 'lg';
  fullScreen?: boolean;
  text?: string;
}

export const Loader: React.FC<LoaderProps> = ({ size = 'md', fullScreen = false, text }) => {
  const content = (
    <div className={styles.loaderContent}>
      <div className={`${styles.spinner} ${styles[size]}`}>
        <div className={styles.spinnerCircle}></div>
      </div>
      {text && <p className={styles.text}>{text}</p>}
    </div>
  );

  if (fullScreen) {
    return <div className={styles.fullScreen}>{content}</div>;
  }

  return content;
};

export const SkeletonLoader: React.FC<{ className?: string }> = ({ className = '' }) => {
  return <div className={`${styles.skeleton} ${className}`}></div>;
};

export const StoryCardSkeleton: React.FC = () => {
  return (
    <div className={styles.storyCardSkeleton}>
      <SkeletonLoader className={styles.cover} />
      <div className={styles.content}>
        <SkeletonLoader className={styles.title} />
        <SkeletonLoader className={styles.excerpt} />
        <SkeletonLoader className={styles.meta} />
      </div>
    </div>
  );
};
