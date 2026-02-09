import { useGetCallerUserProfile, useGetUserProfile, useGetPosts } from '../hooks/useQueries';
import { useAccessRules } from '../hooks/useAccessRules';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { AvatarMedia } from '../components/AvatarMedia';
import { PostCard } from '../components/PostCard';
import { FollowButton } from '../components/FollowButton';
import { PrivateAccountNotice } from '../components/PrivateAccountNotice';
import { StateMessage } from '../components/StateMessage';
import { Badge } from '@/components/ui/badge';
import { Lock, Globe } from 'lucide-react';
import { Principal } from '@dfinity/principal';
import { Visibility } from '../backend';

interface ProfilePageProps {
  targetPrincipal: Principal | null;
}

export function ProfilePage({ targetPrincipal }: ProfilePageProps) {
  const { identity } = useInternetIdentity();
  const { isOwner, canViewPosts } = useAccessRules();

  const viewingPrincipal = targetPrincipal || identity?.getPrincipal() || null;
  const isViewingSelf = !targetPrincipal || isOwner(viewingPrincipal);

  const { data: selfProfile } = useGetCallerUserProfile();
  const { data: targetProfile, isLoading: profileLoading } = useGetUserProfile(
    isViewingSelf ? null : viewingPrincipal
  );
  const { data: posts, isLoading: postsLoading } = useGetPosts(viewingPrincipal);

  const profile = isViewingSelf ? selfProfile : targetProfile;

  if (profileLoading) {
    return (
      <div className="container max-w-4xl py-8">
        <StateMessage type="loading" message="Loading profile..." />
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="container max-w-4xl py-8">
        <StateMessage type="error" message="Profile not found" />
      </div>
    );
  }

  const canView = canViewPosts(profile, viewingPrincipal);

  return (
    <div className="container max-w-4xl py-8">
      <div className="mb-8">
        <div className="flex items-start gap-6 mb-6">
          <AvatarMedia avatar={profile.avatar} displayName={profile.displayName} size="lg" />
          
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-2xl font-bold">{profile.displayName}</h1>
              {profile.visibility === Visibility.hidden ? (
                <Badge variant="secondary" className="gap-1">
                  <Lock className="h-3 w-3" />
                  Private
                </Badge>
              ) : (
                <Badge variant="secondary" className="gap-1">
                  <Globe className="h-3 w-3" />
                  Public
                </Badge>
              )}
            </div>

            {profile.bio && (
              <p className="text-muted-foreground mb-4">{profile.bio}</p>
            )}

            {!isViewingSelf && viewingPrincipal && (
              <FollowButton targetPrincipal={viewingPrincipal} targetProfile={profile} />
            )}
          </div>
        </div>
      </div>

      <div className="border-t pt-8">
        <h2 className="text-xl font-semibold mb-6">Posts</h2>

        {!canView ? (
          <PrivateAccountNotice displayName={profile.displayName} />
        ) : postsLoading ? (
          <StateMessage type="loading" message="Loading posts..." />
        ) : !posts || posts.length === 0 ? (
          <StateMessage
            type="empty"
            message={isViewingSelf ? "You haven't posted anything yet" : "No posts yet"}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} authorProfile={profile} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

