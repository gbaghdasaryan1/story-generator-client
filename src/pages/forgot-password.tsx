import Head from 'next/head';
import { AuthLayout } from '@/widgets/auth-layout';
import { ForgotPasswordForm } from '@/features/auth';

export default function ForgotPasswordPage() {
  return (
    <>
      <Head>
        <title>Forgot Password - Story AI</title>
        <meta name="description" content="Reset your Story AI password" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <AuthLayout>
        <ForgotPasswordForm />
      </AuthLayout>
    </>
  );
}
