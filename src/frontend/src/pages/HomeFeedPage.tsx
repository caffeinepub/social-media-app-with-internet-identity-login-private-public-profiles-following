import { useGetCallerUserProfile } from '../hooks/useQueries';
import { StateMessage } from '../components/StateMessage';
import { Principal } from '@dfinity/principal';
import type { Page } from '../components/AppLayout';

interface HomeFeedPageProps {
  onNavigateToProfile: (page: Page, principal?: Principal) => void;
}

export function HomeFeedPage({ onNavigateToProfile }: HomeFeedPageProps) {
  const { data: profile, isLoading } = useGetCallerUserProfile();

  if (isLoading) {
    return (
      <div className="container max-w-2xl py-8">
        <StateMessage type="loading" message="Loading your feed..." />
      </div>
    );
  }

  return (
    <div className="container max-w-2xl py-8">
      <h1 className="text-2xl font-bold mb-6">Home</h1>
      <StateMessage
        type="empty"
        message="Your feed is empty. Follow others to see their posts here!"
        illustration="/assets/generated/empty-feed-illustration.dim_1200x800.png"
      />
    </div>
  );
}

