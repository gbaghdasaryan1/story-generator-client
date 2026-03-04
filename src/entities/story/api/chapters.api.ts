import { api } from '@/shared/api/client';
import {
  Chapter,
  CreateChapterDto,
  UpdateChapterDto,
} from '@/shared/types';

export const chaptersApi = {
  // Get all chapters for a story
  getChapters: async (storyId: string): Promise<Chapter[]> => {
    const response = await api.get<Chapter[]>(`/stories/${storyId}/chapters`);
    return response.data;
  },

  // Get single chapter
  getChapter: async (storyId: string, chapterId: string): Promise<Chapter> => {
    const response = await api.get<Chapter>(`/stories/${storyId}/chapters/${chapterId}`);
    return response.data;
  },

  // Create chapter
  createChapter: async (storyId: string, data: CreateChapterDto): Promise<Chapter> => {
    const response = await api.post<Chapter>(`/stories/${storyId}/chapters`, data);
    return response.data;
  },

  // Update chapter
  updateChapter: async (storyId: string, chapterId: string, data: UpdateChapterDto): Promise<Chapter> => {
    const response = await api.patch<Chapter>(`/stories/${storyId}/chapters/${chapterId}`, data);
    return response.data;
  },

  // Delete chapter
  deleteChapter: async (storyId: string, chapterId: string): Promise<void> => {
    await api.delete(`/stories/${storyId}/chapters/${chapterId}`);
  },

  // Reorder chapters
  reorderChapters: async (storyId: string, chapterIds: string[]): Promise<Chapter[]> => {
    const response = await api.patch<Chapter[]>(`/stories/${storyId}/chapters/reorder`, {
      chapterIds,
    });
    return response.data;
  },
};
