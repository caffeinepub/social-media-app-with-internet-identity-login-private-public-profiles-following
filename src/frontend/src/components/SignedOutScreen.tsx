import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';

export function SignedOutScreen() {
  const { login, loginStatus } = useInternetIdentity();
  const isLoggingIn = loginStatus === 'logging-in';

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-background via-background to-accent/10 p-4">
      <div className="w-full max-w-md space-y-8 text-center">
        <div className="space-y-4">
          <img
            src="/assets/generated/app-logo.dim_512x512.png"
            alt="App Logo"
            className="mx-auto h-24 w-24 rounded-3xl shadow-lg"
          />
          <h1 className="text-4xl font-bold tracking-tight">Welcome</h1>
          <p className="text-lg text-muted-foreground">
            Share your moments with friends and followers
          </p>
        </div>

        <div className="space-y-4 pt-8">
          <Button
            onClick={login}
            disabled={isLoggingIn}
            size="lg"
            className="w-full text-lg h-12 rounded-full"
          >
            {isLoggingIn ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Signing in...
              </>
            ) : (
              'Sign in to continue'
            )}
          </Button>
          <p className="text-xs text-muted-foreground">
            Secure authentication powered by Internet Identity
          </p>
        </div>
      </div>

      <footer className="absolute bottom-4 text-center text-sm text-muted-foreground">
        © 2026. Built with ❤️ using{' '}
        <a
          href="https://caffeine.ai"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-foreground"
        >
          caffeine.ai
        </a>
      </footer>
    </div>
  );
}

