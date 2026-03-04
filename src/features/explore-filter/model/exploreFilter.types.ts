export type ExploreTab = 'trending' | 'latest' | 'top-rated';

export interface ExploreFilterState {
  search: string;
  genre: string | 'all';
  tab: ExploreTab;
}

export const EXPLORE_GENRE_OPTIONS = [
  { value: 'all', label: 'All Genres' },
  { value: 'fantasy', label: 'Fantasy' },
  { value: 'sci-fi', label: 'Sci-Fi' },
  { value: 'mystery', label: 'Mystery' },
  { value: 'romance', label: 'Romance' },
  { value: 'thriller', label: 'Thriller' },
  { value: 'horror', label: 'Horror' },
  { value: 'adventure', label: 'Adventure' },
] as const;

export const EXPLORE_TABS = [
  { value: 'trending', label: '🔥 Trending' },
  { value: 'latest', label: '✨ Latest' },
  { value: 'top-rated', label: '⭐ Top Rated' },
] as const;
