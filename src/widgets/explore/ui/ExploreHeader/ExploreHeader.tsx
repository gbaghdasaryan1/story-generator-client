import React from 'react';
import styles from './ExploreHeader.module.scss';

export const ExploreHeader: React.FC = () => {
  return (
    <div className={styles.header}>
      <h1 className={styles.title}>Explore Community Stories</h1>
      <p className={styles.description}>
        Discover amazing AI-generated stories from creators around the world
      </p>
    </div>
  );
};
