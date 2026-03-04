import { apiClient } from '@/shared/api/client';
import { GenerateStoryPayload } from '../model/createStory.types';
import { Story } from '@/entities/story/model/story.types';

export const createStoryApi = {
  generateStory: async (payload: GenerateStoryPayload): Promise<Story> => {
    const response = await apiClient.post<Story>('/stories/generate', payload);
    return response as any as Story;
  },
};
