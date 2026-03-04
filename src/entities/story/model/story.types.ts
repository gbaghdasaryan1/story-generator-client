export interface Story {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  genre: any;
  wordCount: undefined;
  id: string;
  title: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
  status: StoryStatus;
}

export type StoryStatus = 'draft' | 'generating' | 'completed' | 'error';

export interface StorySummary {
  id: string;
  title: string;
  genre?: string;
  status: StoryStatus;
  wordCount?: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateStoryPayload {
  title: string;
}

export interface UpdateStoryPayload {
  id: string;
  title?: string;
  content?: string;
  status?: StoryStatus;
}

export interface StoriesQueryParams {
  search?: string;
  status?: StoryStatus | 'all';
  genre?: string | 'all';
  sortBy?: 'ASC' | 'DESC' ;
  order?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}

export interface StoriesQueryResponse {
  stories: StorySummary[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface StoryState {
  stories: Story[];
  currentStory: Story | null;
  isLoading: boolean;
  error: string | null;
  
  // Actions
  setStories: (stories: Story[]) => void;
  addStory: (story: Story) => void;
  updateStory: (payload: UpdateStoryPayload) => void;
  deleteStory: (id: string) => void;
  setCurrentStory: (story: Story | null) => void;
  setLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
  clearError: () => void;
}
