import { api } from '@/shared/api/client';
import { PublicStoryDetail, PublicStoriesQueryParams, PublicStoriesQueryResponse } from '../model/publicStory.types';
import { MOCK_PUBLIC_STORIES, getMockStoryDetail } from './mockPublicStories';
import { Story } from '@/shared/types';

// Use mock data for development (set to false to use real API)
const USE_MOCK_DATA = false;

// Helper function to simulate API delay
const simulateDelay = (ms: number = 500) => new Promise(resolve => setTimeout(resolve, ms));

// Mock implementation with filtering and pagination
const getMockPublicStories = async (params?: PublicStoriesQueryParams): Promise<PublicStoriesQueryResponse> => {
  await simulateDelay();

  let stories = [...MOCK_PUBLIC_STORIES];

  // Apply search filter
  if (params?.search) {
    const searchLower = params.search.toLowerCase();
    stories = stories.filter(
      story =>
        story.title.toLowerCase().includes(searchLower) ||
        story.excerpt.toLowerCase().includes(searchLower) ||
        story.genre.toLowerCase().includes(searchLower)
    );
  }

  // Apply genre filter
  if (params?.genre && params.genre !== 'all') {
    stories = stories.filter(story => story.genre === params.genre);
  }

  // Apply tab-based sorting
  if (params?.tab) {
    switch (params.tab) {
      case 'trending':
        // Sort by combination of likes and views
        stories.sort((a, b) => {
          const scoreA = (a.stats?.likes ?? 0) * 2 + (a.stats?.views ?? 0);
          const scoreB = (b.stats?.likes ?? 0) * 2 + (b.stats?.views ?? 0);
          return scoreB - scoreA;
        });
        break;
      case 'latest':
        stories.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
      case 'top-rated':
        // Sort by likes
        stories.sort((a, b) => (b.stats?.likes ?? 0) - (a.stats?.likes ?? 0));
        break;
    }
  }

  // Pagination
  const page = params?.page || 1;
  const limit = params?.limit || 12;
  const total = stories.length;
  const totalPages = Math.ceil(total / limit);
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const paginatedStories = stories.slice(startIndex, endIndex);

  return {
    stories: paginatedStories,
    total,
    page,
    limit,
    totalPages,
  };
};

export const publicStoryApi = {
  // Get all public stories with filters
  getPublicStories: async (params?: PublicStoriesQueryParams): Promise<PublicStoriesQueryResponse> => {
    if (USE_MOCK_DATA) {
      return getMockPublicStories(params);
    }
    
    // Map frontend params to backend query params
    const queryParams: Record<string, string | number | undefined> = {
      page: params?.page || 1,
      limit: params?.limit || 12,
    };
    
    // Map tab to sortBy and order (backend expects uppercase ASC/DESC)
    if (params?.tab) {
      switch (params.tab) {
        case 'trending':
          queryParams.sortBy = 'likesCount';
          queryParams.order = 'DESC';
          break;
        case 'latest':
          queryParams.sortBy = 'createdAt';
          queryParams.order = 'DESC';
          break;
        case 'top-rated':
          queryParams.sortBy = 'likesCount';
          queryParams.order = 'DESC';
          break;
        default:
          queryParams.sortBy = 'createdAt';
          queryParams.order = 'DESC';
      }
    } else {
      queryParams.sortBy = 'createdAt';
      queryParams.order = 'DESC';
    }
    
    if (params?.search) {
      queryParams.search = params.search;
    }
    
    if (params?.genre && params.genre !== 'all') {
      queryParams.genre = params.genre;
    }
    
    const response = await api.get<PublicStoriesQueryResponse>('/stories', { params: queryParams });
    return response as unknown as PublicStoriesQueryResponse;
  },

  // Get public story detail by ID
  getPublicStory: async (id: string): Promise<Story> => {
   
    const response = await api.get<PublicStoryDetail>(`/stories/${id}`);
    return response as unknown as Story;
  },

  // Like a story
  likeStory: async (id: string): Promise<{ liked: boolean; likesCount: number }> => {
    if (USE_MOCK_DATA) {
      await simulateDelay(200);
      const story = MOCK_PUBLIC_STORIES.find(s => s.id === id);
      if (story && story.stats) {
        story.isLiked = true;
        story.stats.likes += 1;
        return { liked: true, likesCount: story.stats.likes };
      }
      throw new Error('Story not found');
    }
    const response = await api.post<{ liked: boolean; likesCount: number }>(`/stories/${id}/like`);
    return response as unknown as { liked: boolean; likesCount: number };
  },

  // Unlike a story
  unlikeStory: async (id: string): Promise<{ liked: boolean; likesCount: number }> => {
    if (USE_MOCK_DATA) {
      await simulateDelay(200);
      const story = MOCK_PUBLIC_STORIES.find(s => s.id === id);
      if (story && story.stats) {
        story.isLiked = false;
        story.stats.likes = Math.max(0, story.stats.likes - 1);
        return { liked: false, likesCount: story.stats.likes };
      }
      throw new Error('Story not found');
    }
    const response = await api.delete<{ liked: boolean; likesCount: number }>(`/stories/${id}/like`);
    return response as unknown as { liked: boolean; likesCount: number };
  },

  // Bookmark a story
  bookmarkStory: async (id: string): Promise<{ bookmarked: boolean; bookmarksCount: number }> => {
    if (USE_MOCK_DATA) {
      await simulateDelay(200);
      const story = MOCK_PUBLIC_STORIES.find(s => s.id === id);
      if (story && story.stats) {
        story.isBookmarked = true;
        story.stats.bookmarks += 1;
        return { bookmarked: true, bookmarksCount: story.stats.bookmarks };
      }
      throw new Error('Story not found');
    }
    const response = await api.post<{ bookmarked: boolean; bookmarksCount: number }>(`/stories/${id}/bookmark`);
    return response as unknown as { bookmarked: boolean; bookmarksCount: number };
  },

  // Remove bookmark
  unbookmarkStory: async (id: string): Promise<{ bookmarked: boolean; bookmarksCount: number }> => {
    if (USE_MOCK_DATA) {
      await simulateDelay(200);
      const story = MOCK_PUBLIC_STORIES.find(s => s.id === id);
      if (story && story.stats) {
        story.isBookmarked = false;
        story.stats.bookmarks = Math.max(0, story.stats.bookmarks - 1);
        return { bookmarked: false, bookmarksCount: story.stats.bookmarks };
      }
      throw new Error('Story not found');
    }
    const response = await api.delete<{ bookmarked: boolean; bookmarksCount: number }>(`/stories/${id}/bookmark`);
    return response as unknown as { bookmarked: boolean; bookmarksCount: number };
  },
};
