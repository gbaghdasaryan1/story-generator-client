import { api } from '@/shared/api/client';
import {
  Story,
  StoryDetail,
  CreateStoryDto,
  UpdateStoryDto,
  PaginatedResponse,
  PaginationParams,
} from '@/shared/types';

export const storiesApi = {
  // Get all user stories
  getMyStories: async (params?: PaginationParams): Promise<PaginatedResponse<Story>> => {
    const response = await api.get<PaginatedResponse<Story>>('/stories', { params });
    return response as unknown as PaginatedResponse<Story>;
  },

  // Get single story by ID
  getStory: async (id: string): Promise<StoryDetail> => {
    const response = await api.get<StoryDetail>(`/stories/${id}`);
    return response as unknown as StoryDetail;
  },

  // Create new story
  createStory: async (data: CreateStoryDto): Promise<Story> => {
    const response = await api.post<Story>('/stories', data);
    return response as unknown as Story;
  },

  // Update story
  updateStory: async (id: string, data: UpdateStoryDto): Promise<Story> => {
    const response = await api.patch<Story>(`/stories/${id}`, data);
    return response as unknown as Story;
  },

  // Delete story
  deleteStory: async (id: string): Promise<void> => {
    await api.delete(`/stories/${id}`);
  },

  // Publish story (change status to published)
  publishStory: async (id: string): Promise<Story> => {
    const response = await api.patch<Story>(`/stories/${id}/publish`);
    return response as unknown as Story;
  },

  // Unpublish story (change status to draft)
  unpublishStory: async (id: string): Promise<Story> => {
    const response = await api.patch<Story>(`/stories/${id}/unpublish`);
    return response as unknown as Story;
  },

  // Get user's stories by user ID
  getUserStories: async (userId: string, params?: PaginationParams): Promise<PaginatedResponse<Story>> => {
    const response = await api.get<PaginatedResponse<Story>>(`/users/${userId}/stories`, { params });
    return response as unknown as PaginatedResponse<Story>;
  },
};
