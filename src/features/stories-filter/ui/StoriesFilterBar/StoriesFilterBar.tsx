import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { GENRE_OPTIONS, STATUS_OPTIONS, SORT_OPTIONS, StoriesFilterState } from '../../model/storiesFilter.types';
import { StoryStatus } from '@/entities/story';
import styles from './StoriesFilterBar.module.scss';

interface StoriesFilterBarProps {
  filters: StoriesFilterState;
  onFilterChange: (filters: Partial<StoriesFilterState>) => void;
}

export const StoriesFilterBar: React.FC<StoriesFilterBarProps> = ({ filters, onFilterChange }) => {
  const [searchInput, setSearchInput] = useState(filters.search);
  const router = useRouter();

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchInput !== filters.search) {
        onFilterChange({ search: searchInput, page: 1 });
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [searchInput, filters.search, onFilterChange]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchInput(e.target.value);
  };

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onFilterChange({ status: e.target.value as StoryStatus | 'all', page: 1 });
  };

  const handleGenreChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onFilterChange({ genre: e.target.value, page: 1 });
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const [sortBy, order] = e.target.value.split('-') as ['createdAt' | 'updatedAt' | 'title', 'asc' | 'desc'];
    onFilterChange({ sortBy, order, page: 1 });
  };

  const handleCreateNew = () => {
    router.push('/stories/create');
  };

  return (
    <div className={styles.filterBar}>
      <div className={styles.searchSection}>
        <input
          type="text"
          className={styles.searchInput}
          placeholder="Search stories..."
          value={searchInput}
          onChange={handleSearchChange}
        />
      </div>

      <div className={styles.filtersSection}>
        <select
          className={styles.select}
          value={filters.status}
          onChange={handleStatusChange}
        >
          {STATUS_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        <select
          className={styles.select}
          value={filters.genre}
          onChange={handleGenreChange}
        >
          {GENRE_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        <select
          className={styles.select}
          value={`${filters.sortBy}-${filters.order}`}
          onChange={handleSortChange}
        >
          {SORT_OPTIONS.map((option) => (
            <React.Fragment key={option.value}>
              <option value={`${option.value}-desc`}>
                {option.label} (Newest)
              </option>
              <option value={`${option.value}-asc`}>
                {option.label} (Oldest)
              </option>
            </React.Fragment>
          ))}
        </select>
      </div>

      <div className={styles.actionSection}>
        <button className={styles.createButton} onClick={handleCreateNew}>
          + New Story
        </button>
      </div>
    </div>
  );
};
