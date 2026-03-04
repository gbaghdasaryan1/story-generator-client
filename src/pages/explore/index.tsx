import React from 'react';
import { NextPage } from 'next';
import Head from 'next/head';
import { AppLayout } from '@/widgets/app-layout';
import { Explore } from '@/widgets/explore';

const ExplorePage: NextPage = () => {
  return (
    <>
      <Head>
        <title>Explore Stories | AI Story Generator</title>
        <meta name="description" content="Discover amazing AI-generated stories from the community" />
      </Head>

      <AppLayout pageTitle="Explore">
        <Explore />
      </AppLayout>
    </>
  );
};

export default ExplorePage;
