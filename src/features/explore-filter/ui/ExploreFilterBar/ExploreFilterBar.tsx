import React, { useState, useEffect } from 'react';
import { EXPLORE_GENRE_OPTIONS, ExploreFilterState } from '../../model/exploreFilter.types';
import styles from './ExploreFilterBar.module.scss';

interface ExploreFilterBarProps {
  filters: ExploreFilterState;
  onFilterChange: (filters: Partial<ExploreFilterState>) => void;
}

export const ExploreFilterBar: React.FC<ExploreFilterBarProps> = ({ filters, onFilterChange }) => {
  const [searchInput, setSearchInput] = useState(filters.search);

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchInput !== filters.search) {
        onFilterChange({ search: searchInput });
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [searchInput, filters.search, onFilterChange]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchInput(e.target.value);
  };

  const handleGenreChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onFilterChange({ genre: e.target.value });
  };

  return (
    <div className={styles.filterBar}>
      <div className={styles.searchSection}>
        <input
          type="text"
          className={styles.searchInput}
          placeholder="Search community stories..."
          value={searchInput}
          onChange={handleSearchChange}
        />
      </div>

      <div className={styles.filtersSection}>
        <select
          className={styles.select}
          value={filters.genre}
          onChange={handleGenreChange}
        >
          {EXPLORE_GENRE_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};
