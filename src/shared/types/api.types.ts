/* eslint-disable @typescript-eslint/no-explicit-any */
// =====================================================
// Core API Response Types
// =====================================================

export interface ApiResponse<T = unknown> {
  data: T;
  message?: string;
  success: boolean;
}

export interface ApiError {
  message: string;
  statusCode: number;
  error?: string;
}

export interface PaginationParams {
  page?: number;
  limit?: number;
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: PaginationMeta;
}

// =====================================================
// User Types
// =====================================================

export interface User {
  name: string;
  id: string;
  email: string;
  username: string;
  firstName?: string;
  lastName?: string;
  avatar?: string;
  bio?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Profile extends User {
  storiesCount: number;
  followersCount: number;
  followingCount: number;
  likedStoriesCount: number;
  bookmarkedStoriesCount: number;
}

// =====================================================
// Auth Types
// =====================================================

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  username: string;
  password: string;
  firstName?: string;
  lastName?: string;
}

export interface AuthResponse {
  access_token: string;
  user: User;
}

export interface RefreshTokenResponse {
  access_token: string;
}

// =====================================================
// Story Types
// =====================================================

export enum StoryStatus {
  GENERATING = 'generating',
  DRAFT = 'draft',
  PUBLIC = 'public',
}

export enum StoryGenre {
  FANTASY = 'Fantasy',
  SCI_FI = 'Sci-Fi',
  MYSTERY = 'Mystery',
  ROMANCE = 'Romance',
  HORROR = 'Horror',
  THRILLER = 'Thriller',
  ADVENTURE = 'Adventure',
  DRAMA = 'Drama',
  COMEDY = 'Comedy',
  HISTORICAL = 'Historical',
}

export interface Character {
  name: string;
  role: string;
  description: string;
}

export interface Characters {
  protagonist: Character;
  antagonist: Character;
}

export interface Outline {
  act1: string;
  act2: string;
  act3: string;
  themes: string[];
}

export interface Story {
  id: string;
  title: string;
  description: string | null;
  status: StoryStatus;
  outline: Outline | null;
  characters: Characters | null;
  coverImage: string | null;
  likesCount: number;
  bookmarksCount: number;
  viewsCount: number;
  authorId: string;
  author?: User;
  chapters?: Chapter[];
  createdAt: string;
  updatedAt: string;
}

export interface StoryDetail extends Story {
  chapters: Chapter[];
  isLiked?: boolean;
  isBookmarked?: boolean;
  likes?: any[];
  bookmarks?: any[];
}

export interface CreateStoryDto {
  title: string;
  description?: string;
  coverImage?: string;
}

export interface UpdateStoryDto {
  title?: string;
  description?: string;
  coverImage?: string;
  status?: StoryStatus;
  outline?: any;
  characters?: any;
}

// =====================================================
// Chapter Types
// =====================================================

export interface Chapter {
  id: string;
  storyId: string;
  title: string;
  content: string;
  chapterNumber: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateChapterDto {
  title: string;
  content: string;
  chapterNumber?: number;
}

export interface UpdateChapterDto {
  title?: string;
  content?: string;
  chapterNumber?: number;
}

// =====================================================
// AI Generation Types
// =====================================================

export enum GenerationStatus {
  PENDING = 'pending',
  PROCESSING = 'processing',
  COMPLETED = 'completed',
  FAILED = 'failed',
}

export interface GenerateStoryDto {
  prompt: string;
  genre?: string;
  themes?: string[];
  customSettings?: Record<string, any>;
}

export interface GenerationJob {
  id: string;
  userId: string;
  prompt: string;
  genre?: string;
  themes?: string[];
  customSettings?: Record<string, any>;
  status: GenerationStatus;
  storyId?: string;
  error?: string;
  createdAt: string;
  updatedAt: string;
}

// =====================================================
// Public Story Types
// =====================================================

export interface PublicStory {
  id: string;
  title: string;
  description: string | null;
  excerpt?: string;
  genre?: StoryGenre;
  coverImage?: string | null;
  author?: {
    id: string;
    username?: string;
    name?: string;
    avatar?: string;
  };
  stats?: {
    views: number;
    likes: number;
    bookmarks: number;
    chapters: number;
    shares?: number;
  };
  rating?: number;
  totalRatings?: number;
  wordCount?: number;
  tags?: string[];
  status: StoryStatus;
  content?: string;
  outline?: Outline | null;
  characters?: Characters | null;
  likesCount: number;
  bookmarksCount: number;
  viewsCount: number;
  isLiked?: boolean;
  isBookmarked?: boolean;
  chapters?: PublicChapter[];
  createdAt: string;
  updatedAt: string;
}

export interface PublicStoryDetail extends PublicStory {
  chapters: PublicChapter[];
  isLiked: boolean;
  isBookmarked: boolean;
}

export interface PublicChapter {
  id: string;
  title: string;
  content: string;
  chapterNumber: number;
}

export interface PublicStoriesParams extends PaginationParams {
  search?: string;
  genre?: string;
  sortBy?: 'createdAt' | 'likesCount' | 'viewsCount' | 'trending';
  order?: 'asc' | 'desc';
}

// =====================================================
// Like & Bookmark Types
// =====================================================

export interface Like {
  id: string;
  userId: string;
  storyId: string;
  createdAt: string;
}

export interface Bookmark {
  id: string;
  userId: string;
  storyId: string;
  createdAt: string;
}

export interface LikeResponse {
  liked: boolean;
  likesCount: number;
}

export interface BookmarkResponse {
  bookmarked: boolean;
  bookmarksCount: number;
}

// =====================================================
// Query Keys (for React Query)
// =====================================================

export const QUERY_KEYS = {
  // Auth
  ME: ['auth', 'me'] as const,
  
  // Users
  USER: (id: string) => ['users', id] as const,
  PROFILE: (id: string) => ['profile', id] as const,
  
  // Stories
  STORIES: ['stories'] as const,
  STORY: (id: string) => ['stories', id] as const,
  USER_STORIES: (userId: string) => ['users', userId, 'stories'] as const,
  
  // Chapters
  CHAPTERS: (storyId: string) => ['stories', storyId, 'chapters'] as const,
  CHAPTER: (storyId: string, chapterId: string) => ['stories', storyId, 'chapters', chapterId] as const,
  
  // Public
  PUBLIC_STORIES: (params?: PublicStoriesParams) => ['public', 'stories', params] as const,
  PUBLIC_STORY: (id: string) => ['public', 'stories', id] as const,
  
  // Likes & Bookmarks
  LIKED_STORIES: ['liked-stories'] as const,
  BOOKMARKED_STORIES: ['bookmarked-stories'] as const,
  
  // Generation
  GENERATION_JOB: (id: string) => ['generation', id] as const,
  GENERATION_JOBS: ['generation', 'jobs'] as const,
} as const;
