import { useState } from 'react';
import { TopBar } from './TopBar';
import { BottomNav } from './BottomNav';
import { HomeFeedPage } from '../pages/HomeFeedPage';
import { ExplorePage } from '../pages/ExplorePage';
import { UploadPage } from '../pages/UploadPage';
import { ProfilePage } from '../pages/ProfilePage';
import { SettingsPage } from '../pages/SettingsPage';
import { Principal } from '@dfinity/principal';

export type Page = 'home' | 'explore' | 'upload' | 'profile' | 'settings';

export function AppLayout() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [viewingProfile, setViewingProfile] = useState<Principal | null>(null);

  const handleNavigate = (page: Page, profilePrincipal?: Principal) => {
    setCurrentPage(page);
    if (page === 'profile' && profilePrincipal) {
      setViewingProfile(profilePrincipal);
    } else if (page === 'profile') {
      setViewingProfile(null);
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomeFeedPage onNavigateToProfile={handleNavigate} />;
      case 'explore':
        return <ExplorePage onNavigateToProfile={handleNavigate} />;
      case 'upload':
        return <UploadPage onUploadComplete={() => handleNavigate('profile')} />;
      case 'profile':
        return <ProfilePage targetPrincipal={viewingProfile} />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <HomeFeedPage onNavigateToProfile={handleNavigate} />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <TopBar />
      <main className="flex-1 pb-20">
        {renderPage()}
      </main>
      <BottomNav currentPage={currentPage} onNavigate={handleNavigate} />
    </div>
  );
}

