import Head from 'next/head';
import { MarketingLayout } from '@/widgets/marketing-layout';
import { HomeHero } from '@/widgets/home-hero';
import { HomeFeatures } from '@/widgets/home-features';
import { HomeTestimonials } from '@/widgets/home-testimonials';
import { HomeCTA } from '@/widgets/home-cta';

export default function Home() {
  return (
    <>
      <Head>
        <title>Story AI - Turn Ideas Into Stories With AI</title>
        <meta
          name="description"
          content="Transform your ideas into captivating narratives. Build worlds, create characters, and generate engaging stories with AI-powered storytelling platform."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <MarketingLayout>
        <HomeHero />
        <HomeFeatures />
        <HomeTestimonials />
        <HomeCTA />
      </MarketingLayout>
    </>
  );
}
