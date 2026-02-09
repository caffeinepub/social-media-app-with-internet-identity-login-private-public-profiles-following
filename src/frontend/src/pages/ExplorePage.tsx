import { useState } from 'react';
import { useGetCallerUserProfile } from '../hooks/useQueries';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { StateMessage } from '../components/StateMessage';
import { Principal } from '@dfinity/principal';
import type { Page } from '../components/AppLayout';

interface ExplorePageProps {
  onNavigateToProfile: (page: Page, principal?: Principal) => void;
}

export function ExplorePage({ onNavigateToProfile }: ExplorePageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const { data: profile } = useGetCallerUserProfile();

  return (
    <div className="container max-w-2xl py-8">
      <h1 className="text-2xl font-bold mb-6">Explore</h1>

      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search users..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      <StateMessage
        type="empty"
        message="Search for users by their display name to discover new content"
      />
    </div>
  );
}

