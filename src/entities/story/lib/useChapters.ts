import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { chaptersApi } from '../api/chapters.api';
import { QUERY_KEYS, CreateChapterDto, UpdateChapterDto } from '@/shared/types';

// Get all chapters for a story
export function useChapters(storyId: string) {
  return useQuery({
    queryKey: QUERY_KEYS.CHAPTERS(storyId),
    queryFn: () => chaptersApi.getChapters(storyId),
    enabled: !!storyId,
  });
}

// Get single chapter
export function useChapter(storyId: string, chapterId: string) {
  return useQuery({
    queryKey: QUERY_KEYS.CHAPTER(storyId, chapterId),
    queryFn: () => chaptersApi.getChapter(storyId, chapterId),
    enabled: !!storyId && !!chapterId,
  });
}

// Create chapter mutation
export function useCreateChapter(storyId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateChapterDto) => chaptersApi.createChapter(storyId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.CHAPTERS(storyId) });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.STORY(storyId) });
    },
  });
}

// Update chapter mutation
export function useUpdateChapter(storyId: string, chapterId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: UpdateChapterDto) => chaptersApi.updateChapter(storyId, chapterId, data),
    onMutate: async (updates) => {
      await queryClient.cancelQueries({ queryKey: QUERY_KEYS.CHAPTER(storyId, chapterId) });

      const previousChapter = queryClient.getQueryData(QUERY_KEYS.CHAPTER(storyId, chapterId));

      queryClient.setQueryData(QUERY_KEYS.CHAPTER(storyId, chapterId), (old: unknown) => {
        if (!old || typeof old !== 'object') return old;
        return {
          ...old,
          ...updates,
        };
      });

      return { previousChapter };
    },
    onError: (_error, _variables, context) => {
      if (context?.previousChapter) {
        queryClient.setQueryData(
          QUERY_KEYS.CHAPTER(storyId, chapterId),
          context.previousChapter
        );
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.CHAPTER(storyId, chapterId) });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.CHAPTERS(storyId) });
    },
  });
}

// Delete chapter mutation
export function useDeleteChapter(storyId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (chapterId: string) => chaptersApi.deleteChapter(storyId, chapterId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.CHAPTERS(storyId) });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.STORY(storyId) });
    },
  });
}

// Reorder chapters mutation
export function useReorderChapters(storyId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (chapterIds: string[]) => chaptersApi.reorderChapters(storyId, chapterIds),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.CHAPTERS(storyId) });
    },
  });
}
