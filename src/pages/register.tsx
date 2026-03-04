import Head from 'next/head';
import { AuthLayout } from '@/widgets/auth-layout';
import { RegisterForm } from '@/features/auth';

export default function RegisterPage() {
  return (
    <>
      <Head>
        <title>Sign Up - Story AI</title>
        <meta name="description" content="Create your Story AI account" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <AuthLayout>
        <RegisterForm />
      </AuthLayout>
    </>
  );
}
