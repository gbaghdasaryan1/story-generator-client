import { useMutation, useQueryClient, UseMutationResult } from '@tanstack/react-query';
import { bookmarkStoryApi } from '../api/bookmarkStory.api';

interface BookmarkStoryParams {
  storyId: string;
  isBookmarked: boolean;
}

export const useBookmarkStory = (): UseMutationResult<
  { bookmarked: boolean; bookmarksCount: number },
  Error,
  BookmarkStoryParams
> => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ storyId, isBookmarked }: BookmarkStoryParams) =>
      bookmarkStoryApi.toggleBookmark(storyId, isBookmarked),
    onSuccess: () => {
      // Invalidate public stories queries to refresh data
      queryClient.invalidateQueries({ queryKey: ['public-stories'] });
      queryClient.invalidateQueries({ queryKey: ['public-story'] });
    },
  });
};
