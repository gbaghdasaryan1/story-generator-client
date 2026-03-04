import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { bookmarksApi } from '../api/bookmarks.api';
import { QUERY_KEYS, BookmarkResponse } from '@/shared/types';

// Toggle bookmark mutation
export function useBookmarkStory(storyId: string) {
  const queryClient = useQueryClient();

  type ContextType = { previousPublicStory: unknown; previousStory: unknown };

  return useMutation<BookmarkResponse, Error, boolean, ContextType>({
    mutationFn: (isBookmarked: boolean) =>
      isBookmarked ? bookmarksApi.removeBookmark(storyId) : bookmarksApi.bookmarkStory(storyId),
    onMutate: async (isBookmarked: boolean) => {
      await queryClient.cancelQueries({ queryKey: QUERY_KEYS.PUBLIC_STORY(storyId) });
      await queryClient.cancelQueries({ queryKey: QUERY_KEYS.STORY(storyId) });

      const previousPublicStory = queryClient.getQueryData(QUERY_KEYS.PUBLIC_STORY(storyId));
      const previousStory = queryClient.getQueryData(QUERY_KEYS.STORY(storyId));

      queryClient.setQueryData(QUERY_KEYS.PUBLIC_STORY(storyId), (old: unknown) => {
        if (!old) return old;
        const story = old as { stats: { bookmarks: number } };
        return {
          ...old,
          isBookmarked: !isBookmarked,
          stats: {
            ...story.stats,
            bookmarks: story.stats.bookmarks + (isBookmarked ? -1 : 1),
          },
        };
      });

      queryClient.setQueryData(QUERY_KEYS.STORY(storyId), (old: unknown) => {
        if (!old) return old;
        const story = old as { bookmarksCount: number };
        return {
          ...old,
          isBookmarked: !isBookmarked,
          bookmarksCount: story.bookmarksCount + (isBookmarked ? -1 : 1),
        };
      });

      return { previousPublicStory, previousStory };
    },
    onError: (_error: Error, _variables: boolean, context: ContextType | undefined) => {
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
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.BOOKMARKED_STORIES });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.PUBLIC_STORIES() });
    },
  });
}

// Get bookmarked stories
export function useBookmarkedStories() {
  return useQuery({
    queryKey: QUERY_KEYS.BOOKMARKED_STORIES,
    queryFn: () => bookmarksApi.getBookmarkedStories(),
  });
}
