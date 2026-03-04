import { api } from '@/shared/api/client';
import { LikeResponse, Story, PaginatedResponse } from '@/shared/types';

export const likesApi = {
  // Like a story
  likeStory: async (storyId: string): Promise<LikeResponse> => {
    const response = await api.post<LikeResponse>(`/stories/${storyId}/like`);
    return response as unknown as LikeResponse;
  },

  // Unlike a story
  unlikeStory: async (storyId: string): Promise<LikeResponse> => {
    const response = await api.delete<LikeResponse>(`/stories/${storyId}/like`);
    return response as unknown as LikeResponse;
  },

  // Get liked stories
  getLikedStories: async (): Promise<PaginatedResponse<Story>> => {
    const response = await api.get<PaginatedResponse<Story>>('/likes/stories');
    return response as unknown as PaginatedResponse<Story>;
  },

  // Check if story is liked
  isStoryLiked: async (storyId: string): Promise<{ liked: boolean }> => {
    const response = await api.get<{ liked: boolean }>(`/stories/${storyId}/liked`);
    return response as unknown as { liked: boolean };
  },
};
