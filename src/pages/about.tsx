import Head from 'next/head';
import { MarketingLayout } from '@/widgets/marketing-layout';
import { AboutContent } from '@/widgets/about-content';
import { HomeCTA } from '@/widgets/home-cta';

export default function AboutPage() {
  return (
    <>
      <Head>
        <title>About Us - Story AI</title>
        <meta
          name="description"
          content="Learn about Story AI's mission to democratize storytelling through the power of artificial intelligence."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <MarketingLayout>
        <AboutContent />
        <HomeCTA />
      </MarketingLayout>
    </>
  );
}
