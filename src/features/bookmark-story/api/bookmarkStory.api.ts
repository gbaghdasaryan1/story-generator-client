import { publicStoryApi } from '@/entities/public-story';

export const bookmarkStoryApi = {
  toggleBookmark: async (id: string, isBookmarked: boolean) => {
    if (isBookmarked) {
      return publicStoryApi.unbookmarkStory(id);
    } else {
      return publicStoryApi.bookmarkStory(id);
    }
  },
};
