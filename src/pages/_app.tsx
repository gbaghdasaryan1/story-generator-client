import '@/app/styles/globals.scss';
import type { AppProps } from 'next/app';
import { ThemeProvider, QueryProvider } from '@/app/providers';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <QueryProvider>
      <ThemeProvider>
        <Component {...pageProps} />
      </ThemeProvider>
    </QueryProvider>
  );
}
