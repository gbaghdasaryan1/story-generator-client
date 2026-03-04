import React from 'react';
import { EXPLORE_TABS, ExploreTab } from '../../model/exploreFilter.types';
import styles from './ExploreTabs.module.scss';

interface ExploreTabsProps {
  activeTab: ExploreTab;
  onTabChange: (tab: ExploreTab) => void;
}

export const ExploreTabs: React.FC<ExploreTabsProps> = ({ activeTab, onTabChange }) => {
  return (
    <div className={styles.tabs}>
      {EXPLORE_TABS.map((tab) => (
        <button
          key={tab.value}
          className={`${styles.tab} ${activeTab === tab.value ? styles.active : ''}`}
          onClick={() => onTabChange(tab.value)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
};
