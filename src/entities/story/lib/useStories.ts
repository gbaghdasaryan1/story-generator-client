import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { storiesApi } from '../api/stories.api';
import {
  QUERY_KEYS,
  CreateStoryDto,
  UpdateStoryDto,
  PaginationParams,
} from '@/shared/types';
import { useRouter } from 'next/router';

// Get all user stories
export function useStories(params?: PaginationParams) {
  return useQuery({
    queryKey: [...QUERY_KEYS.STORIES, params],
    queryFn: () => storiesApi.getMyStories(params),
  });
}

// Get single story
export function useStory(id: string) {
  return useQuery({
    queryKey: QUERY_KEYS.STORY(id),
    queryFn: () => storiesApi.getStory(id),
    enabled: !!id,
  });
}

// Create story mutation
export function useCreateStory() {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: (data: CreateStoryDto) => storiesApi.createStory(data),
    onSuccess: (newStory) => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.STORIES });
      router.push(`/stories/${newStory.id}`);
    },
  });
}

// Update story mutation
export function useUpdateStory(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: UpdateStoryDto) => storiesApi.updateStory(id, data),
    onMutate: async (updates) => {
      // Cancel outgoing queries
      await queryClient.cancelQueries({ queryKey: QUERY_KEYS.STORY(id) });

      // Snapshot previous value
      const previousStory = queryClient.getQueryData(QUERY_KEYS.STORY(id));

      // Optimistically update
      queryClient.setQueryData(QUERY_KEYS.STORY(id), (old: unknown) => {
        if (!old || typeof old !== 'object') return old;
        return {
          ...old,
          ...updates,
        };
      });

      return { previousStory };
    },
    onError: (_error, _variables, context) => {
      // Rollback on error
      if (context?.previousStory) {
        queryClient.setQueryData(QUERY_KEYS.STORY(id), context.previousStory);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.STORY(id) });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.STORIES });
    },
  });
}

// Delete story mutation
export function useDeleteStory() {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: (id: string) => storiesApi.deleteStory(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.STORIES });
      router.push('/dashboard');
    },
  });
}

// Publish story mutation
export function usePublishStory(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => storiesApi.publishStory(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.STORY(id) });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.STORIES });
    },
  });
}

// Unpublish story mutation
export function useUnpublishStory(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => storiesApi.unpublishStory(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.STORY(id) });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.STORIES });
    },
  });
}

// Get user stories
export function useUserStories(userId: string, params?: PaginationParams) {
  return useQuery({
    queryKey: [...QUERY_KEYS.USER_STORIES(userId), params],
    queryFn: () => storiesApi.getUserStories(userId, params),
    enabled: !!userId,
  });
}
