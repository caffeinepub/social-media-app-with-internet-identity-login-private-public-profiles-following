import { useSession } from '../hooks/useSession';
import { Button } from '@/components/ui/button';
import { LogOut } from 'lucide-react';

export function TopBar() {
  const { logout, shortPrincipal } = useSession();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center justify-between">
        <div className="flex items-center gap-2">
          <img
            src="/assets/generated/app-logo.dim_512x512.png"
            alt="Logo"
            className="h-8 w-8 rounded-lg"
          />
          <span className="font-semibold text-lg">Moments</span>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-sm text-muted-foreground hidden sm:inline">
            {shortPrincipal}
          </span>
          <Button
            variant="ghost"
            size="sm"
            onClick={logout}
            className="gap-2"
          >
            <LogOut className="h-4 w-4" />
            <span className="hidden sm:inline">Sign out</span>
          </Button>
        </div>
      </div>
    </header>
  );
}

