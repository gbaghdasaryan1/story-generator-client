import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { ProtectedRoute } from '@/shared/lib/ProtectedRoute';
import { AppLayout } from '@/widgets/app-layout';
import { useGenerateStory, useGenerationJob } from '@/features/create-story/model/useGeneration';
import { Button, Card, CardBody, CardHeader, Loader } from '@/shared/ui';
import { StoryGenre, GenerationStatus, GenerateStoryDto } from '@/shared/types';
import styles from '../styles/Generate.module.scss';

const GENRE_OPTIONS = Object.values(StoryGenre);

const THEME_OPTIONS = [
  'friendship',
  'love',
  'adventure',
  'mystery',
  'betrayal',
  'redemption',
  'courage',
  'sacrifice',
  'discovery',
  'revenge',
  'family',
  'survival',
];

export default function GeneratePage() {
  const router = useRouter();
  const { jobId } = router.query;
  
  const generateMutation = useGenerateStory();
  const { data: generationJob } = useGenerationJob(
    jobId as string | null,
    { enabled: !!jobId }
  );

  const [formData, setFormData] = useState({
    prompt: '',
    genre: StoryGenre.FANTASY,
    themes: [] as string[],
    length: 'medium' as 'short' | 'medium' | 'long',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (generationJob?.status === GenerationStatus.COMPLETED && generationJob.storyId) {
      setTimeout(() => {
        router.push(`/stories/${generationJob.storyId}`);
      }, 2000);
    }
  }, [generationJob, router]);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.prompt.trim()) {
      newErrors.prompt = 'Please provide a story prompt';
    } else if (formData.prompt.length < 10) {
      newErrors.prompt = 'Prompt must be at least 10 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validate()) return;
    
    try {
      // Map frontend form data to backend DTO
      const generateDto: GenerateStoryDto = {
        prompt: formData.prompt,
        genre: formData.genre,
        themes: formData.themes.length > 0 ? formData.themes : undefined,
        customSettings: {
          length: formData.length,
        },
      };
      await generateMutation.mutateAsync(generateDto);
    } catch (error) {
      console.error('Failed to generate story:', error);
    }
  };

  const handleThemeToggle = (theme: string) => {
    setFormData(prev => ({
      ...prev,
      themes: prev.themes.includes(theme)
        ? prev.themes.filter(t => t !== theme)
        : [...prev.themes, theme],
    }));
  };

  // Show generation progress if we have a job ID
  if (jobId && generationJob) {
    return (
      <ProtectedRoute>
        <Head>
          <title>Generating Story... | Story AI</title>
        </Head>
        
        <AppLayout pageTitle="AI Story Generation">
          <div className={styles.container}>
            <Card>
              <CardBody>
                <div className={styles.progress}>
                  {generationJob.status === GenerationStatus.PROCESSING && (
                    <>
                      <Loader size="lg" />
                      <h2>Generating Your Story...</h2>
                      <p>This may take a minute. Please don&apos;t close this page.</p>
                      
                      <div className={styles.progressInfo}>
                        {generationJob.genre && (
                          <div className={styles.infoItem}>
                            <strong>Genre:</strong> {generationJob.genre}
                          </div>
                        )}
                        {generationJob.themes && generationJob.themes.length > 0 && (
                          <div className={styles.infoItem}>
                            <strong>Themes:</strong> {generationJob.themes.join(', ')}
                          </div>
                        )}
                        {generationJob.customSettings?.length && (
                          <div className={styles.infoItem}>
                            <strong>Length:</strong> {generationJob.customSettings.length}
                          </div>
                        )}
                        <div className={styles.infoItem}>
                          <strong>Prompt:</strong> {generationJob.prompt}
                        </div>
                      </div>
                    </>
                  )}

                  {generationJob.status === GenerationStatus.COMPLETED && (
                    <>
                      <div className={styles.successIcon}>✓</div>
                      <h2>Story Generated Successfully!</h2>
                      <p>Redirecting you to your story...</p>
                      <Button onClick={() => router.push(`/stories/${generationJob.storyId}`)}>
                        View Story Now
                      </Button>
                    </>
                  )}

                  {generationJob.status === GenerationStatus.FAILED && (
                    <>
                      <div className={styles.errorIcon}>✕</div>
                      <h2>Generation Failed</h2>
                      <p className={styles.errorMessage}>
                        {generationJob.error || 'Something went wrong. Please try again.'}
                      </p>
                      <Button onClick={() => router.push('/generate')}>
                        Try Again
                      </Button>
                    </>
                  )}
                </div>
              </CardBody>
            </Card>
          </div>
        </AppLayout>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <Head>
        <title>Generate Story with AI | Story AI</title>
        <meta name="description" content="Create amazing stories with AI" />
      </Head>
      
      <AppLayout pageTitle="AI Story Generation">
        <div className={styles.container}>
          <Card>
            <CardHeader>
              <h1>Generate a Story with AI</h1>
              <p className={styles.subtitle}>
                Describe your story idea, select a genre and themes, and let AI create an amazing story for you.
              </p>
            </CardHeader>

            <CardBody>
              <form onSubmit={handleSubmit} className={styles.form}>
                {generateMutation.error && (
                  <div className={styles.error}>
                    {(generateMutation.error as Error & { response?: { data?: { message?: string } } })?.response?.data?.message || 
                     'Failed to generate story. Please try again.'}
                  </div>
                )}

                <div className={styles.formField}>
                  <label htmlFor="prompt">
                    Story Prompt <span className={styles.required}>*</span>
                  </label>
                  <textarea
                    id="prompt"
                    className={styles.textarea}
                    value={formData.prompt}
                    onChange={(e) => setFormData({ ...formData, prompt: e.target.value })}
                    placeholder="Describe your story idea... (e.g., 'A young wizard discovers a hidden magical realm beneath their school')"
                    rows={6}
                    disabled={generateMutation.isPending}
                  />
                  {errors.prompt && <span className={styles.fieldError}>{errors.prompt}</span>}
                  <span className={styles.hint}>
                    Be as specific as possible. Include characters, setting, and plot points.
                  </span>
                </div>

                <div className={styles.formField}>
                  <label htmlFor="genre">
                    Genre <span className={styles.required}>*</span>
                  </label>
                  <select
                    id="genre"
                    className={styles.select}
                    value={formData.genre}
                    onChange={(e) => setFormData({ ...formData, genre: e.target.value as StoryGenre })}
                    disabled={generateMutation.isPending}
                  >
                    {GENRE_OPTIONS.map((genre) => (
                      <option key={genre} value={genre}>
                        {genre}
                      </option>
                    ))}
                  </select>
                </div>

                <div className={styles.formField}>
                  <label>Themes (Optional)</label>
                  <p className={styles.hint}>Select themes that match your story</p>
                  <div className={styles.themeGrid}>
                    {THEME_OPTIONS.map((theme) => (
                      <button
                        key={theme}
                        type="button"
                        className={`${styles.themeButton} ${
                          formData.themes.includes(theme) ? styles.active : ''
                        }`}
                        onClick={() => handleThemeToggle(theme)}
                        disabled={generateMutation.isPending}
                      >
                        {theme}
                      </button>
                    ))}
                  </div>
                </div>

                <div className={styles.formField}>
                  <label>Story Length</label>
                  <div className={styles.lengthOptions}>
                    {(['short', 'medium', 'long'] as const).map((length) => (
                      <button
                        key={length}
                        type="button"
                        className={`${styles.lengthButton} ${
                          formData.length === length ? styles.active : ''
                        }`}
                        onClick={() => setFormData({ ...formData, length })}
                        disabled={generateMutation.isPending}
                      >
                        <strong>{length.charAt(0).toUpperCase() + length.slice(1)}</strong>
                        <span>
                          {length === 'short' && '~3 chapters'}
                          {length === 'medium' && '~5 chapters'}
                          {length === 'long' && '~10 chapters'}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className={styles.actions}>
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => router.push('/dashboard')}
                    disabled={generateMutation.isPending}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    isLoading={generateMutation.isPending}
                    loadingText="Generating..."
                  >
                    Generate Story
                  </Button>
                </div>
              </form>
            </CardBody>
          </Card>

          <div className={styles.info}>
            <h3>How it works</h3>
            <ol>
              <li>Provide a detailed story prompt</li>
              <li>Select your preferred genre</li>
              <li>Choose themes that match your story</li>
              <li>Pick the story length</li>
              <li>Click &quot;Generate Story&quot; and wait for AI to create your story</li>
              <li>Edit and publish your generated story</li>
            </ol>
          </div>
        </div>
      </AppLayout>
    </ProtectedRoute>
  );
}
