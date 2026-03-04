import { api } from '@/shared/api/client';
import { Story as StoryType, PaginatedResponse } from '@/shared/types';
import { CreateStoryPayload, UpdateStoryPayload, StoriesQueryParams } from '../model/story.types';

export const storyApi = {
  // Get all stories with filters and pagination
  getStories: async (params?: StoriesQueryParams): Promise<PaginatedResponse<StoryType>> => {
    const response = await api.get<PaginatedResponse<StoryType>>('/stories', { params });
    return response as unknown as PaginatedResponse<StoryType>;
  },

  // Get story by ID
  getStory: async (id: string): Promise<StoryType> => {
    console.log(id, 'story id');
    
    const response = await api.get<StoryType>(`/stories/${id}`);
    return response as unknown as StoryType;
  },

  // Create new story
  createStory: async (payload: CreateStoryPayload): Promise<StoryType> => {
    const response = await api.post<StoryType>('/stories', payload);
    return response as unknown as StoryType;
  },

  // Update story
  updateStory: async (payload: UpdateStoryPayload): Promise<StoryType> => {
    const { id, ...data } = payload;
    const response = await api.patch<StoryType>(`/stories/${id}`, data);
    return response as unknown as StoryType;
  },

  // Delete story
  deleteStory: async (id: string): Promise<void> => {
    await api.delete(`/stories/${id}`);
  },

  // Generate story content (placeholder for AI generation)
  generateStory: async (id: string): Promise<StoryType> => {
    const response = await api.post<StoryType>(`/stories/${id}/generate`);
    return response as unknown as StoryType;
  },
};
