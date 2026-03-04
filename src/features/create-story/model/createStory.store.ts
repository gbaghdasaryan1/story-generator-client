import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { CreateStoryState, Character } from './createStory.types';

const INITIAL_STATE = {
  step: 1,
  title: '',
  genre: '' as const,
  tone: '' as const,
  length: '' as const,
  chaptersCount: 1,
  characters: [],
};

export const useCreateStoryStore = create<CreateStoryState>()(
  immer((set) => ({
    ...INITIAL_STATE,

    // Navigation
    nextStep: () => {
      set((state) => {
        if (state.step < 3) {
          state.step += 1;
        }
      });
    },

    prevStep: () => {
      set((state) => {
        if (state.step > 1) {
          state.step -= 1;
        }
      });
    },

    goToStep: (step: number) => {
      set((state) => {
        if (step >= 1 && step <= 3) {
          state.step = step;
        }
      });
    },

    // Form updates
    setTitle: (title: string) => {
      set((state) => {
        state.title = title;
      });
    },

    setGenre: (genre) => {
      set((state) => {
        state.genre = genre;
      });
    },

    setTone: (tone) => {
      set((state) => {
        state.tone = tone;
      });
    },

    setLength: (length) => {
      set((state) => {
        state.length = length;
      });
    },

    setChaptersCount: (count: number) => {
      set((state) => {
        state.chaptersCount = Math.max(1, Math.min(50, count));
      });
    },

    // Characters
    addCharacter: () => {
      set((state) => {
        const newCharacter: Character = {
          id: `char-${Date.now()}`,
          name: '',
          role: '',
          description: '',
        };
        state.characters.push(newCharacter);
      });
    },

    removeCharacter: (id: string) => {
      set((state) => {
        state.characters = state.characters.filter((char) => char.id !== id);
      });
    },

    updateCharacter: (id: string, updates: Partial<Character>) => {
      set((state) => {
        const character = state.characters.find((char) => char.id === id);
        if (character) {
          Object.assign(character, updates);
        }
      });
    },

    // Reset
    reset: () => {
      set(INITIAL_STATE);
    },
  }))
);
