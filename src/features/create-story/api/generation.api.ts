import { api } from '@/shared/api/client';
import {
  GenerateStoryDto,
  GenerationJob,
  Story,
} from '@/shared/types';

export const generationApi = {
  // Generate a new story with AI
  generateStory: async (data: GenerateStoryDto): Promise<GenerationJob> => {
    const response = await api.post<GenerationJob>('/stories/generate', data);
    return response as unknown as GenerationJob;
  },

  // Get generation job status
  getGenerationJob: async (jobId: string): Promise<GenerationJob> => {
    const response = await api.get<GenerationJob>(`/generation/${jobId}`);
    return response as unknown as GenerationJob;
  },

  // Get all generation jobs for user
  getGenerationJobs: async (): Promise<GenerationJob[]> => {
    const response = await api.get<GenerationJob[]>('/generation');
    return response as unknown as GenerationJob[];
  },

  // Cancel generation job
  cancelGenerationJob: async (jobId: string): Promise<void> => {
    await api.post(`/generation/${jobId}/cancel`);
  },

  // Get generated story
  getGeneratedStory: async (jobId: string): Promise<Story> => {
    const response = await api.get<Story>(`/generation/${jobId}/story`);
    return response as unknown as Story;
  },
};
