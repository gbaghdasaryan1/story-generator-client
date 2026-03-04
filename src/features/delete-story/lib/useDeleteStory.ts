import { useMutation, useQueryClient, UseMutationResult } from '@tanstack/react-query';
import { deleteStoryApi } from '../api/deleteStory.api';

export const useDeleteStory = (): UseMutationResult<void, Error, string> => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteStoryApi.deleteStory(id),
    onSuccess: () => {
      // Invalidate stories query to refetch the list
      queryClient.invalidateQueries({ queryKey: ['stories'] });
    },
  });
};
