import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { storyApi } from '../api/story.api';
import { StoriesQueryParams } from '../model/story.types';
import { PaginatedResponse, Story } from '@/shared/types';

export const useStoriesQuery = (
  params?: StoriesQueryParams
): UseQueryResult<PaginatedResponse<Story>, Error> => {
  return useQuery({
    queryKey: ['stories', params],
    queryFn: () => storyApi.getStories(params),
    staleTime: 30000, // 30 seconds
  });
};
