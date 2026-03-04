import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { devtools } from 'zustand/middleware';
import { Story, StoryState, UpdateStoryPayload } from './story.types';

export const useStoryStore = create<StoryState>()(
  devtools(
    immer((set) => ({
      stories: [],
      currentStory: null,
      isLoading: false,
      error: null,

      setStories: (stories: Story[]) => {
        set((state) => {
          state.stories = stories;
        });
      },

      addStory: (story: Story) => {
        set((state) => {
          state.stories.unshift(story);
        });
      },

      updateStory: (payload: UpdateStoryPayload) => {
        set((state) => {
          const index = state.stories.findIndex((s) => s.id === payload.id);
          if (index !== -1) {
            if (payload.title !== undefined) {
              state.stories[index].title = payload.title;
            }
            if (payload.content !== undefined) {
              state.stories[index].content = payload.content;
            }
            if (payload.status !== undefined) {
              state.stories[index].status = payload.status;
            }
            state.stories[index].updatedAt = new Date();
          }

          // Update current story if it's the one being edited
          if (state.currentStory?.id === payload.id) {
            if (payload.title !== undefined) {
              state.currentStory.title = payload.title;
            }
            if (payload.content !== undefined) {
              state.currentStory.content = payload.content;
            }
            if (payload.status !== undefined) {
              state.currentStory.status = payload.status;
            }
            state.currentStory.updatedAt = new Date();
          }
        });
      },

      deleteStory: (id: string) => {
        set((state) => {
          state.stories = state.stories.filter((s) => s.id !== id);
          if (state.currentStory?.id === id) {
            state.currentStory = null;
          }
        });
      },

      setCurrentStory: (story: Story | null) => {
        set((state) => {
          state.currentStory = story;
        });
      },

      setLoading: (isLoading: boolean) => {
        set((state) => {
          state.isLoading = isLoading;
        });
      },

      setError: (error: string | null) => {
        set((state) => {
          state.error = error;
        });
      },

      clearError: () => {
        set((state) => {
          state.error = null;
        });
      },
    })),
    { name: 'StoryStore' }
  )
);
