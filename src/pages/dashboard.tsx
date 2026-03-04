import Head from 'next/head';
import { ProtectedRoute } from '@/shared/lib/ProtectedRoute';
import { AppLayout } from '@/widgets/app-layout';
import { DashboardOverview } from '@/widgets/dashboard-overview';

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <Head>
        <title>Dashboard - Story AI</title>
        <meta name="description" content="Your Story AI dashboard" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <AppLayout pageTitle="Dashboard">
        <DashboardOverview />
      </AppLayout>
    </ProtectedRoute>
  );
}
