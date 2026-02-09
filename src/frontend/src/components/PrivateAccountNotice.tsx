import { Lock } from 'lucide-react';

interface PrivateAccountNoticeProps {
  displayName: string;
  isPending?: boolean;
}

export function PrivateAccountNotice({ displayName, isPending }: PrivateAccountNoticeProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="bg-muted rounded-full p-6 mb-4">
        <Lock className="h-12 w-12 text-muted-foreground" />
      </div>
      <h3 className="text-xl font-semibold mb-2">This Account is Private</h3>
      <p className="text-muted-foreground max-w-md">
        {isPending
          ? `Your follow request to ${displayName} is pending approval.`
          : `Follow ${displayName} to see their posts.`}
      </p>
    </div>
  );
}

