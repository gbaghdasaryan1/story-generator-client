import { api } from '@/shared/api/client';
import { BookmarkResponse, Story, PaginatedResponse } from '@/shared/types';

export const bookmarksApi = {
  // Bookmark a story
  bookmarkStory: async (storyId: string): Promise<BookmarkResponse> => {
    const response = await api.post<BookmarkResponse>(`/stories/${storyId}/bookmark`);
    return response as unknown as BookmarkResponse;
  },

  // Remove bookmark
  removeBookmark: async (storyId: string): Promise<BookmarkResponse> => {
    const response = await api.delete<BookmarkResponse>(`/stories/${storyId}/bookmark`);
    return response as unknown as BookmarkResponse;
  },

  // Get bookmarked stories
  getBookmarkedStories: async (): Promise<PaginatedResponse<Story>> => {
    const response = await api.get<PaginatedResponse<Story>>('/bookmarks/stories');
    return response as unknown as PaginatedResponse<Story>;
  },

  // Check if story is bookmarked
  isStoryBookmarked: async (storyId: string): Promise<{ bookmarked: boolean }> => {
    const response = await api.get<{ bookmarked: boolean }>(`/stories/${storyId}/bookmarked`);
    return response as unknown as { bookmarked: boolean };
  },
};
