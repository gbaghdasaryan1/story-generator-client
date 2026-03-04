import Head from 'next/head';
import { useRouter } from 'next/router';
import { ProtectedRoute } from '@/shared/lib/ProtectedRoute';
import { AppLayout } from '@/widgets/app-layout';
import { StoryView } from '@/widgets/story-view';

export default function StoryDetailPage() {
  const router = useRouter();
  const { id } = router.query;

  if (!id || typeof id !== 'string') {
    return null;
  }

  return (
    <ProtectedRoute>
      <Head>
        <title>Story - Story AI</title>
        <meta name="description" content="View your story" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <AppLayout pageTitle="Story">
        <StoryView storyId={id} />
      </AppLayout>
    </ProtectedRoute>
  );
}
