import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { persist, createJSONStorage } from 'zustand/middleware';
import { Theme, ThemeState } from '@/shared/types/theme.types';

const THEME_STORAGE_KEY = 'app-theme';

export const useThemeStore = create<ThemeState>()(
  persist(
    immer((set) => ({
      theme: 'dark' as Theme,
      
      setTheme: (theme: Theme) => {
        set((state) => {
          state.theme = theme;
        });
      },
      
      toggleTheme: () => {
        set((state) => {
          state.theme = state.theme === 'dark' ? 'light' : 'dark';
        });
      },
    })),
    {
      name: THEME_STORAGE_KEY,
      storage: createJSONStorage(() => localStorage),
    }
  )
);
