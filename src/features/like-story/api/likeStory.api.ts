import { publicStoryApi } from '@/entities/public-story';

export const likeStoryApi = {
  toggleLike: async (id: string, isLiked: boolean) => {
    if (isLiked) {
      return publicStoryApi.unlikeStory(id);
    } else {
      return publicStoryApi.likeStory(id);
    }
  },
};
