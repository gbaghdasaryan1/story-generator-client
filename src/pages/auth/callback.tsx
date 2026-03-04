import { useEffect } from 'react';
import type { NextPage } from 'next';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { authApi } from '@/features/auth/api/auth.api';
import { useAuthStore } from '@/features/auth/model/auth.store';

const AuthCallbackPage: NextPage = () => {
  const router = useRouter();
  const setUser = useAuthStore((state) => state.setUser);

  useEffect(() => {
    if (!router.isReady) return;

    const { token } = router.query;
    const accessToken = Array.isArray(token) ? token[0] : token;

    if (!accessToken) {
      // If no token provided, redirect back to login
      router.replace('/login');
      return;
    }

    const completeLogin = async () => {
      try {
        // Store token so axios interceptor sends it
        if (typeof window !== 'undefined') {
          localStorage.setItem('auth-token', accessToken);
        }

        // Fetch current user using the token
        const me = await authApi.me();

        // Update auth store
        setUser(me.user, accessToken);

        // Redirect to dashboard (or any target route)
        router.replace('/dashboard');
      } catch (error) {
        console.error('Auth callback failed:', error);
        // On error, clean up and send user back to login
        if (typeof window !== 'undefined') {
          localStorage.removeItem('auth-token');
        }
        router.replace('/login');
      }
    };

    void completeLogin();
  }, [router, setUser]);

  return (
    <>
      <Head>
        <title>Completing login - Story AI</title>
      </Head>
      <main style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
        <p>Completing login...</p>
      </main>
    </>
  );
};

export default AuthCallbackPage;
