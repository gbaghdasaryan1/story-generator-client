import Head from 'next/head';
import { AuthLayout } from '@/widgets/auth-layout';
import { LoginForm } from '@/features/auth';

export default function LoginPage() {
  return (
    <>
      <Head>
        <title>Login - Story AI</title>
        <meta name="description" content="Sign in to your Story AI account" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <AuthLayout>
        <LoginForm />
      </AuthLayout>
    </>
  );
}
