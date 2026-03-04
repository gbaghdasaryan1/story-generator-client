import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/router';
import { generationApi } from '../api/generation.api';
import { QUERY_KEYS, GenerateStoryDto, GenerationStatus, GenerationJob } from '@/shared/types';
import { useState, useEffect } from 'react';

// Generate story mutation
export function useGenerateStory() {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: (data: GenerateStoryDto) => generationApi.generateStory(data),
    onSuccess: (job) => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.GENERATION_JOBS });
      // Start polling the job status
      router.push(`/generate?jobId=${job.id}`);
    },
  });
}

// Get generation job with polling
export function useGenerationJob(jobId: string | null, options?: { enabled?: boolean }) {
  const [isPolling, setIsPolling] = useState(true);

  const query = useQuery<GenerationJob>({
    queryKey: QUERY_KEYS.GENERATION_JOB(jobId!),
    queryFn: () => generationApi.getGenerationJob(jobId!),
    enabled: !!jobId && (options?.enabled ?? true),
    refetchInterval: (query) => {
      // Stop polling if job is completed or failed
      const data = query.state.data;
      if (data?.status === GenerationStatus.COMPLETED || data?.status === GenerationStatus.FAILED) {
        setIsPolling(false);
        return false;
      }
      // Poll every 2 seconds while processing
      return isPolling ? 2000 : false;
    },
    refetchIntervalInBackground: true,
  });

  useEffect(() => {
    const data = query.data;
    if (data && (data.status === GenerationStatus.COMPLETED || data.status === GenerationStatus.FAILED)) {
      setIsPolling(false);
    }
  }, [query.data]);

  return {
    ...query,
    isPolling: isPolling && query.data?.status === GenerationStatus.PROCESSING,
  };
}

// Get all generation jobs
export function useGenerationJobs() {
  return useQuery({
    queryKey: QUERY_KEYS.GENERATION_JOBS,
    queryFn: () => generationApi.getGenerationJobs(),
  });
}

// Cancel generation job
export function useCancelGenerationJob() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (jobId: string) => generationApi.cancelGenerationJob(jobId),
    onSuccess: (_data, jobId) => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.GENERATION_JOB(jobId) });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.GENERATION_JOBS });
    },
  });
}
