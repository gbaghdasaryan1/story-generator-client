import { useMutation, useQueryClient, UseMutationResult } from '@tanstack/react-query';
import { likeStoryApi } from '../api/likeStory.api';

interface LikeStoryParams {
  storyId: string;
  isLiked: boolean;
}

export const useLikeStory = (): UseMutationResult<
  { liked: boolean; likesCount: number },
  Error,
  LikeStoryParams
> => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ storyId, isLiked }: LikeStoryParams) =>
      likeStoryApi.toggleLike(storyId, isLiked),
    onSuccess: () => {
      // Invalidate public stories queries to refresh data
      queryClient.invalidateQueries({ queryKey: ['public-stories'] });
      queryClient.invalidateQueries({ queryKey: ['public-story'] });
    },
  });
};
