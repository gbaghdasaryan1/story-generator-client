import Head from 'next/head';
import { MarketingLayout } from '@/widgets/marketing-layout';
import { ContactForm } from '@/widgets/contact-form';

export default function ContactPage() {
  return (
    <>
      <Head>
        <title>Contact Us - Story AI</title>
        <meta
          name="description"
          content="Get in touch with the Story AI team. We'd love to hear from you."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <MarketingLayout>
        <ContactForm />
      </MarketingLayout>
    </>
  );
}
