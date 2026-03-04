export type Genre = 'fantasy' | 'sci-fi' | 'mystery' | 'romance' | 'thriller' | 'horror' | 'adventure';

export type Tone = 'light' | 'serious' | 'humorous' | 'dark' | 'inspirational';

export type Length = 'short' | 'medium' | 'long';

export interface Character {
  id: string;
  name: string;
  role: string;
  description: string;
}

export interface CreateStoryFormData {
  title: string;
  genre: Genre | '';
  tone: Tone | '';
  length: Length | '';
  chaptersCount: number;
  characters: Character[];
}

export interface CreateStoryState extends CreateStoryFormData {
  step: number;
  
  // Navigation
  nextStep: () => void;
  prevStep: () => void;
  goToStep: (step: number) => void;
  
  // Form updates
  setTitle: (title: string) => void;
  setGenre: (genre: Genre) => void;
  setTone: (tone: Tone) => void;
  setLength: (length: Length) => void;
  setChaptersCount: (count: number) => void;
  
  // Characters
  addCharacter: () => void;
  removeCharacter: (id: string) => void;
  updateCharacter: (id: string, updates: Partial<Character>) => void;
  
  // Reset
  reset: () => void;
}

export interface GenerateStoryPayload {
  prompt: string;
  genre?: string;
  themes?: string[];
  customSettings?: {
    tone?: string;
    length?: string;
    chaptersCount?: number;
    characters?: Character[];
  };
}
