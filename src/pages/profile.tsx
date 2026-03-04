import Head from 'next/head';
import { ProtectedRoute } from '@/shared/lib/ProtectedRoute';
import { AppLayout } from '@/widgets/app-layout';
import { ProfileSettingsForm } from '@/features/profile-settings/ui/ProfileSettingsForm';

export default function ProfilePage() {
  return (
    <ProtectedRoute>
      <Head>
        <title>Profile Settings - Story AI</title>
        <meta name="description" content="Manage your profile settings" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <AppLayout pageTitle="Profile Settings">
        <ProfileSettingsForm />
      </AppLayout>
    </ProtectedRoute>
  );
}
