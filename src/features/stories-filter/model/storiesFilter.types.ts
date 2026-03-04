import { StoryStatus } from '@/entities/story';

export interface StoriesFilterState {
  search: string;
  status: StoryStatus | 'all';
  genre: string | 'all';
  sortBy: 'createdAt' | 'updatedAt' | 'title';
  order: 'asc' | 'desc';
  page: number;
}

export const GENRE_OPTIONS = [
  { value: 'all', label: 'All Genres' },
  { value: 'fantasy', label: 'Fantasy' },
  { value: 'sci-fi', label: 'Sci-Fi' },
  { value: 'mystery', label: 'Mystery' },
  { value: 'romance', label: 'Romance' },
  { value: 'thriller', label: 'Thriller' },
  { value: 'horror', label: 'Horror' },
  { value: 'adventure', label: 'Adventure' },
] as const;

export const STATUS_OPTIONS = [
  { value: 'all', label: 'All Status' },
  { value: 'draft', label: 'Draft' },
  { value: 'generating', label: 'Generating' },
  { value: 'completed', label: 'Completed' },
  { value: 'error', label: 'Error' },
] as const;

export const SORT_OPTIONS = [
  { value: 'createdAt', label: 'Created Date' },
  { value: 'updatedAt', label: 'Updated Date' },
  { value: 'title', label: 'Title' },
] as const;
