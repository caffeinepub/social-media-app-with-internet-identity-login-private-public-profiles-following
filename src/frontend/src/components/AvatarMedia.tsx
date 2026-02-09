import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import type { ExternalBlob } from '../backend';
import { User } from 'lucide-react';

interface AvatarMediaProps {
  avatar?: ExternalBlob;
  displayName: string;
  size?: 'sm' | 'md' | 'lg';
}

export function AvatarMedia({ avatar, displayName, size = 'md' }: AvatarMediaProps) {
  const sizeClasses = {
    sm: 'h-8 w-8',
    md: 'h-10 w-10',
    lg: 'h-20 w-20',
  };

  const iconSizes = {
    sm: 'h-4 w-4',
    md: 'h-5 w-5',
    lg: 'h-10 w-10',
  };

  const initials = displayName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <Avatar className={sizeClasses[size]}>
      {avatar && <AvatarImage src={avatar.getDirectURL()} alt={displayName} />}
      <AvatarFallback className="bg-primary/10 text-primary">
        {initials || <User className={iconSizes[size]} />}
      </AvatarFallback>
    </Avatar>
  );
}

