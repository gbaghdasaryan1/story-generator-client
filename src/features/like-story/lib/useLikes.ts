import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { likesApi } from '../api/likes.api';
import { QUERY_KEYS } from '@/shared/types';

// Toggle like mutation
export function useLikeStory(storyId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (isLiked: boolean) => 
      isLiked ? likesApi.unlikeStory(storyId) : likesApi.likeStory(storyId),
    onMutate: async (isLiked) => {
      // Cancel outgoing queries
      await queryClient.cancelQueries({ queryKey: QUERY_KEYS.PUBLIC_STORY(storyId) });
      await queryClient.cancelQueries({ queryKey: QUERY_KEYS.STORY(storyId) });

      // Snapshot previous value
      const previousPublicStory = queryClient.getQueryData(QUERY_KEYS.PUBLIC_STORY(storyId));
      const previousStory = queryClient.getQueryData(QUERY_KEYS.STORY(storyId));

      // Optimistically update
      queryClient.setQueryData(QUERY_KEYS.PUBLIC_STORY(storyId), (old: unknown) => {
        if (!old || typeof old !== 'object') return old;
        const story = old as { stats: { likes: number } };
        return {
          ...old,
          isLiked: !isLiked,
          stats: {
            ...story.stats,
            likes: story.stats.likes + (isLiked ? -1 : 1),
          },
        };
      });

      queryClient.setQueryData(QUERY_KEYS.STORY(storyId), (old: unknown) => {
        if (!old || typeof old !== 'object') return old;
        const story = old as { likesCount: number };
        return {
          ...old,
          isLiked: !isLiked,
          likesCount: story.likesCount + (isLiked ? -1 : 1),
        };
      });

      return { previousPublicStory, previousStory };
    },
    onError: (_error, _variables, context) => {
      // Rollback on error
      if (context?.previousPublicStory) {
        queryClient.setQueryData(QUERY_KEYS.PUBLIC_STORY(storyId), context.previousPublicStory);
      }
      if (context?.previousStory) {
        queryClient.setQueryData(QUERY_KEYS.STORY(storyId), context.previousStory);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.PUBLIC_STORY(storyId) });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.STORY(storyId) });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.LIKED_STORIES });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.PUBLIC_STORIES() });
    },
  });
}

// Get liked stories
export function useLikedStories() {
  return useQuery({
    queryKey: QUERY_KEYS.LIKED_STORIES,
    queryFn: () => likesApi.getLikedStories(),
  });
}
