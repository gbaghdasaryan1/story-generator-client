import Head from 'next/head';
import { MarketingLayout } from '@/widgets/marketing-layout';
import { HowItWorksHero } from '@/widgets/how-it-works-hero';
import { HomeCTA } from '@/widgets/home-cta';

export default function HowItWorksPage() {
  return (
    <>
      <Head>
        <title>How It Works - Story AI</title>
        <meta
          name="description"
          content="Learn how Story AI helps you create amazing stories in three simple steps. From idea to finished narrative in minutes."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <MarketingLayout>
        <HowItWorksHero />
        <HomeCTA />
      </MarketingLayout>
    </>
  );
}
