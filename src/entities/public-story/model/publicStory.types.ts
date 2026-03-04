export interface PublicStory {
  id: string;
  title: string;
  excerpt: string;
  genre: string;
  wordCount?: number;
  status?: 'published' | 'featured';
  createdAt: Date;
  author?: {
    id: string;
    name: string;
    avatar?: string;
  };
  stats?: {
    likes: number;
    bookmarks: number;
    views: number;
    shares: number;
  };
  isLiked?: boolean;
  isBookmarked?: boolean;
}

export interface PublicStoriesQueryParams {
  search?: string;
  genre?: string | 'all';
  tab?: 'trending' | 'latest' | 'top-rated';
  sortBy?: 'likes' | 'views' | 'createdAt' | 'rating';
  order?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}

export interface PublicStoriesQueryResponse {
  stories: PublicStory[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface PublicStoryDetail extends PublicStory {
  content?: string;
  chapters?: Array<{
    id: string;
    title: string;
    content: string;
    order: number;
  }>;
  tags?: string[];
  rating?: number;
  totalRatings?: number;
}
