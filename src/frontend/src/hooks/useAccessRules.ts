import { useInternetIdentity } from './useInternetIdentity';
import { Principal } from '@dfinity/principal';
import { Visibility, FollowStatus, type UserProfile } from '../backend';

export function useAccessRules() {
  const { identity } = useInternetIdentity();

  const isOwner = (targetPrincipal: Principal | null): boolean => {
    if (!identity || !targetPrincipal) return false;
    return identity.getPrincipal().toString() === targetPrincipal.toString();
  };

  const canViewProfile = (
    profile: UserProfile | null | undefined,
    targetPrincipal: Principal | null,
    followStatus?: FollowStatus
  ): boolean => {
    if (!profile) return false;
    if (isOwner(targetPrincipal)) return true;
    if (profile.visibility === Visibility.visible) return true;
    return followStatus === FollowStatus.approved;
  };

  const canViewPosts = (
    profile: UserProfile | null | undefined,
    targetPrincipal: Principal | null,
    followStatus?: FollowStatus
  ): boolean => {
    return canViewProfile(profile, targetPrincipal, followStatus);
  };

  return {
    isOwner,
    canViewProfile,
    canViewPosts,
  };
}

