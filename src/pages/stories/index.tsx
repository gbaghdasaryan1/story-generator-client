import React from 'react';
import { NextPage } from 'next';
import Head from 'next/head';
import { AppLayout } from '@/widgets/app-layout';
import { StoriesLibrary } from '@/widgets/stories-library';

const StoriesPage: NextPage = () => {
  return (
    <>
      <Head>
        <title>My Stories | AI Story Generator</title>
        <meta name="description" content="Manage your AI-generated stories" />
      </Head>

      <AppLayout pageTitle="My Stories">
        <StoriesLibrary />
      </AppLayout>
    </>
  );
};

export default StoriesPage;
