import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { publicStoryApi } from '../api/publicStory.api';
import { PublicStoriesQueryParams, PublicStoriesQueryResponse } from '../model/publicStory.types';
import { Story } from '@/shared/types';

export const usePublicStoriesQuery = (
  params: PublicStoriesQueryParams
): UseQueryResult<PublicStoriesQueryResponse, Error> => {
  return useQuery({
    queryKey: ['public-stories', params],
    queryFn: () => publicStoryApi.getPublicStories(params),
    staleTime: 60000, // 1 minute
  });
};

export const usePublicStoryQuery = (id: string): UseQueryResult<Story, Error> => {
  return useQuery({
    queryKey: ['public-story', id],
    queryFn: () => publicStoryApi.getPublicStory(id),
    enabled: !!id,
  });
};
