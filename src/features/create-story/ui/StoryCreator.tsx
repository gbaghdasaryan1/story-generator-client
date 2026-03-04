import { useState, FormEvent } from 'react';
import { useMutation } from '@tanstack/react-query';
import { useQueryClient } from '@tanstack/react-query';
import { storyApi, useStoryStore } from '@/entities/story';
import styles from './StoryCreator.module.scss';
import { QUERY_KEYS } from '@/shared/types';

export const StoryCreator: React.FC = () => {
  const [title, setTitle] = useState('');
  const queryClient = useQueryClient();
  const setError = useStoryStore((state) => state.setError);

  const createMutation = useMutation({
    mutationFn: storyApi.createStory,
    onSuccess: (newStory) => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.STORIES });
      setTitle('');
      console.log('Story created:', newStory);
    },
    onError: (error: Error) => {
      const errorMessage = error instanceof Error ? error.message : 'Failed to create story';
      setError(errorMessage);
      console.error('Failed to create story:', error);
    },
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    
    if (!title.trim()) {
      setError('Please enter a story title');
      return;
    }

    createMutation.mutate({ title: title.trim() });
  };

  return (
    <div className={styles.creator}>
      <h2 className={styles.title}>Create New Story</h2>
      <p className={styles.description}>
        Enter a title for your story and let AI generate the content
      </p>
      
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.inputGroup}>
          <label htmlFor="story-title" className={styles.label}>
            Story Title
          </label>
          <input
            id="story-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter your story title..."
            className={styles.input}
            disabled={createMutation.isPending}
            maxLength={100}
          />
        </div>

        <button
          type="submit"
          className={styles.submitButton}
          disabled={createMutation.isPending || !title.trim()}
        >
          {createMutation.isPending ? (
            <>
              <span className={styles.spinner} />
              Creating...
            </>
          ) : (
            'Create Story'
          )}
        </button>
      </form>

      {createMutation.isSuccess && (
        <div className={styles.successMessage}>
          Story created successfully! 🎉
        </div>
      )}
    </div>
  );
};
