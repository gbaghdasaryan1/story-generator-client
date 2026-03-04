import { useRouter } from 'next/router';
import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import { createStoryApi } from '../../api/createStory.api';
import { Button } from '@/shared/ui/Button';
import { StepBasicInfo } from '../steps/StepBasicInfo';
import { StepCharacters } from '../steps/StepCharacters';
import { StepReview } from '../steps/StepReview';
import styles from './CreateStoryFlow.module.scss';
import { useCreateStoryStore } from '../../model/createStory.store';

const STEPS = [
  { number: 1, title: 'Basic Info', description: 'Story fundamentals' },
  { number: 2, title: 'Characters', description: 'Add your cast' },
  { number: 3, title: 'Review', description: 'Final check' },
];

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0,
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    zIndex: 0,
    x: direction < 0 ? 300 : -300,
    opacity: 0,
  }),
};

export const CreateStoryFlow: React.FC = () => {
  const router = useRouter();
  const [direction, setDirection] = useState(0);
  const {
    step,
    title,
    genre,
    tone,
    length,
    chaptersCount,
    characters,
    nextStep,
    prevStep,
    reset,
  } = useCreateStoryStore();

  const generateMutation = useMutation({
    mutationFn: createStoryApi.generateStory,
    onSuccess: (story) => {
      reset();
      router.push(`/stories/${story.id}`);
    },
    onError: (error) => {
      console.error('Failed to generate story:', error);
      alert('Failed to generate story. Please try again.');
    },
  });
  

  const handleGenerate = () => {
    // Build prompt from form data
    const characterDescriptions = characters.length > 0
      ? ` Characters: ${characters.map(c => `${c.name} (${c.role}): ${c.description}`).join(', ')}`
      : '';
    
    const prompt = `Create a ${tone} ${genre} story titled "${title}".${characterDescriptions}`;
    
    generateMutation.mutate({
      prompt,
      genre,
      customSettings: {
        tone,
        length,
        chaptersCount,
        characters: characters.length > 0 ? characters : undefined,
      },
    });
  };

  // Validation for Step 1
  const isStep1Valid = () => {
    return (
      title.trim() !== '' &&
      genre !== '' &&
      tone !== '' &&
      length !== '' &&
      chaptersCount > 0
    );
  };

  // Validation for Step 2
  const isStep2Valid = () => {
    // Characters are optional, but if added, they must have name, role, and description
    if (characters.length === 0) return true;
    
    return characters.every(
      (char) =>
        char.name.trim() !== '' &&
        char.role.trim() !== '' &&
        char.description.trim() !== ''
    );
  };

  const canProceedToNextStep = () => {
    if (step === 1) return isStep1Valid();
    if (step === 2) return isStep2Valid();
    return false;
  };

  const handleNext = () => {
    setDirection(1);
    nextStep();
  };

  const handlePrev = () => {
    setDirection(-1);
    prevStep();
  };

  return (
    <div className={styles.flow}>
      {/* Step Indicator */}
      <div className={styles.stepIndicator}>
        {STEPS.map((s, index) => (
          <div key={s.number} className={styles.stepIndicatorItem}>
            <div
              className={`${styles.stepNumber} ${
                step === s.number
                  ? styles.active
                  : step > s.number
                  ? styles.completed
                  : ''
              }`}
            >
              {step > s.number ? '✓' : s.number}
            </div>
            <div className={styles.stepInfo}>
              <div className={styles.stepTitle}>{s.title}</div>
              <div className={styles.stepDescription}>{s.description}</div>
            </div>
            {index < STEPS.length - 1 && (
              <div
                className={`${styles.stepLine} ${
                  step > s.number ? styles.completed : ''
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* Step Content */}
      <div className={styles.stepContent}>
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={step}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: 'spring', stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 },
            }}
          >
            {step === 1 && <StepBasicInfo />}
            {step === 2 && <StepCharacters />}
            {step === 3 && (
              <StepReview
                onGenerate={handleGenerate}
                isGenerating={generateMutation.isPending}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation */}
      {step < 3 && (
        <div className={styles.navigation}>
          {step > 1 && (
            <Button
              type="button"
              variant="outline"
              onClick={handlePrev}
            >
              ← Previous
            </Button>
          )}
          <Button
            type="button"
            variant="primary"
            onClick={handleNext}
            disabled={!canProceedToNextStep()}
            className={step === 1 ? styles.nextOnly : ''}
          >
            Next →
          </Button>
        </div>
      )}
    </div>
  );
};
