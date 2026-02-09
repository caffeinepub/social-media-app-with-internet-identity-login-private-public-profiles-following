import { Loader2, AlertCircle } from 'lucide-react';

interface StateMessageProps {
  type: 'loading' | 'error' | 'empty';
  message?: string;
  illustration?: string;
}

export function StateMessage({ type, message, illustration }: StateMessageProps) {
  if (type === 'loading') {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary mb-4" />
        <p className="text-muted-foreground">{message || 'Loading...'}</p>
      </div>
    );
  }

  if (type === 'error') {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <AlertCircle className="h-12 w-12 text-destructive mb-4" />
        <p className="text-foreground font-medium mb-2">Something went wrong</p>
        <p className="text-sm text-muted-foreground max-w-md">
          {message || 'An error occurred. Please try again.'}
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      {illustration && (
        <img
          src={illustration}
          alt="Empty state"
          className="w-64 h-auto mb-6 opacity-50"
        />
      )}
      <p className="text-muted-foreground max-w-md">
        {message || 'Nothing to see here yet'}
      </p>
    </div>
  );
}

