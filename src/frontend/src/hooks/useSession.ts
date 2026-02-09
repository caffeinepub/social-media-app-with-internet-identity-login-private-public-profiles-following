import { useInternetIdentity } from './useInternetIdentity';
import { useQueryClient } from '@tanstack/react-query';
import { useCallback } from 'react';

export function useSession() {
  const { identity, clear, loginStatus } = useInternetIdentity();
  const queryClient = useQueryClient();

  const isAuthenticated = !!identity;
  const principalId = identity?.getPrincipal().toString() || '';
  const shortPrincipal = principalId ? `${principalId.slice(0, 5)}...${principalId.slice(-3)}` : '';

  const logout = useCallback(async () => {
    await clear();
    queryClient.clear();
  }, [clear, queryClient]);

  return {
    isAuthenticated,
    identity,
    principalId,
    shortPrincipal,
    logout,
    loginStatus,
  };
}

