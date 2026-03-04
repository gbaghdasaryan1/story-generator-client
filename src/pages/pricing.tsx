import Head from 'next/head';
import { MarketingLayout } from '@/widgets/marketing-layout';
import { PricingCards } from '@/widgets/pricing-cards';
import { PricingFAQ } from '@/widgets/pricing-faq';
import { HomeCTA } from '@/widgets/home-cta';

export default function PricingPage() {
  return (
    <>
      <Head>
        <title>Pricing - Story AI</title>
        <meta
          name="description"
          content="Choose the perfect plan for your storytelling needs. Start free, upgrade when you need more. All plans include 14-day free trial."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <MarketingLayout>
        <PricingCards />
        <PricingFAQ />
        <HomeCTA />
      </MarketingLayout>
    </>
  );
}
