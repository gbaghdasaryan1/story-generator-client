import { NextPage } from 'next';
import { useRouter } from 'next/router';
import Head from 'next/head';
import { AppLayout } from '@/widgets/app-layout';
import { PublicStoryView } from '@/widgets/public-story-view';
import { usePublicStoryQuery } from '@/entities/public-story';

const PublicStoryDetailPage: NextPage = () => {
  const router = useRouter();
  const { id } = router.query;

  const { data: story, isLoading, error } = usePublicStoryQuery(id as string);

  if (isLoading) {
    return (
      <AppLayout pageTitle="Loading...">
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          minHeight: '400px',
          color: '#9CA3AF'
        }}>
          Loading story...
        </div>
      </AppLayout>
    );
  }

  if (error || !story) {
    return (
      <AppLayout pageTitle="Error">
        <div style={{ 
          display: 'flex', 
          flexDirection: 'column',
          justifyContent: 'center', 
          alignItems: 'center', 
          minHeight: '400px',
          gap: '16px',
          color: '#9CA3AF'
        }}>
          <div style={{ fontSize: '48px' }}>😕</div>
          <div>Story not found</div>
          <button
            onClick={() => router.push('/explore')}
            style={{
              padding: '8px 24px',
              background: 'linear-gradient(135deg, #7C3AED, #3B82F6)',
              border: 'none',
              borderRadius: '8px',
              color: '#F9FAFB',
              cursor: 'pointer',
              marginTop: '16px'
            }}
          >
            Back to Explore
          </button>
        </div>
      </AppLayout>
    );
  }

  return (
    <>
      <Head>
        <title>{story.title} | AI Story Generator</title>
        {/* <meta name="description" content={story.author} /> */}
      </Head>

      <AppLayout pageTitle={story.title}>
        <PublicStoryView story={story} />
      </AppLayout>
    </>
  );
};

export default PublicStoryDetailPage;
