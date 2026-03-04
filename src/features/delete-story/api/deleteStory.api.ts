import { storyApi } from '@/entities/story';

export const deleteStoryApi = {
  deleteStory: (id: string) => storyApi.deleteStory(id),
};
