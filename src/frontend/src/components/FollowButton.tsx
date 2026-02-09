import { useState } from 'react';
import { useFollowUser, useGetFollowStatus } from '../hooks/useQueries';
import { useAccessRules } from '../hooks/useAccessRules';
import { Button } from '@/components/ui/button';
import { Loader2, UserPlus, UserCheck, Clock } from 'lucide-react';
import { toast } from 'sonner';
import { normalizeError } from '../lib/errors';
import { Principal } from '@dfinity/principal';
import { Visibility, FollowStatus, type UserProfile } from '../backend';

interface FollowButtonProps {
  targetPrincipal: Principal;
  targetProfile: UserProfile;
}

export function FollowButton({ targetPrincipal, targetProfile }: FollowButtonProps) {
  const { isOwner } = useAccessRules();
  const { data: followStatus, isLoading: statusLoading } = useGetFollowStatus(targetPrincipal);
  const followUser = useFollowUser();
  const [isProcessing, setIsProcessing] = useState(false);

  if (isOwner(targetPrincipal)) {
    return null;
  }

  const handleFollow = async () => {
    setIsProcessing(true);
    try {
      await followUser.mutateAsync(targetPrincipal);
      if (targetProfile.visibility === Visibility.hidden) {
        toast.success('Follow request sent');
      } else {
        toast.success('Now following');
      }
    } catch (error) {
      toast.error(normalizeError(error));
    } finally {
      setIsProcessing(false);
    }
  };

  const isLoading = statusLoading || isProcessing;

  if (followStatus === FollowStatus.approved) {
    return (
      <Button variant="secondary" size="sm" disabled>
        <UserCheck className="h-4 w-4 mr-2" />
        Following
      </Button>
    );
  }

  if (followStatus === FollowStatus.pending) {
    return (
      <Button variant="secondary" size="sm" disabled>
        <Clock className="h-4 w-4 mr-2" />
        Requested
      </Button>
    );
  }

  return (
    <Button onClick={handleFollow} size="sm" disabled={isLoading}>
      {isLoading ? (
        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
      ) : (
        <UserPlus className="h-4 w-4 mr-2" />
      )}
      Follow
    </Button>
  );
}

