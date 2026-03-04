import Head from 'next/head';
import { ProtectedRoute } from '@/shared/lib/ProtectedRoute';
import { AppLayout } from '@/widgets/app-layout';
import { CreateStoryFlow } from '@/features/create-story';

export default function CreateStoryPage() {
  return (
    <ProtectedRoute>
      <Head>
        <title>Create Story - Story AI</title>
        <meta name="description" content="Create a new AI-generated story" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <AppLayout pageTitle="Create Story">
        <CreateStoryFlow />
      </AppLayout>
    </ProtectedRoute>
  );
}
