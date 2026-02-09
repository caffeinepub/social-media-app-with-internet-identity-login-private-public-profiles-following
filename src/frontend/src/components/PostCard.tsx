import { MediaPreview } from './MediaPreview';
import { AvatarMedia } from './AvatarMedia';
import type { Post, UserProfile } from '../backend';
import { formatDistanceToNow } from 'date-fns';

interface PostCardProps {
  post: Post;
  authorProfile?: UserProfile;
  onAuthorClick?: () => void;
}

export function PostCard({ post, authorProfile, onAuthorClick }: PostCardProps) {
  const timestamp = new Date(Number(post.timestamp) / 1000000);
  const timeAgo = formatDistanceToNow(timestamp, { addSuffix: true });

  return (
    <div className="bg-card rounded-lg overflow-hidden border">
      <div className="p-3 flex items-center gap-3">
        <button onClick={onAuthorClick} className="flex items-center gap-3 hover:opacity-80">
          <AvatarMedia
            avatar={authorProfile?.avatar}
            displayName={authorProfile?.displayName || 'User'}
            size="sm"
          />
          <div className="text-left">
            <p className="font-semibold text-sm">{authorProfile?.displayName || 'User'}</p>
            <p className="text-xs text-muted-foreground">{timeAgo}</p>
          </div>
        </button>
      </div>

      <div className="aspect-square bg-muted">
        <MediaPreview content={post.content} />
      </div>

      {post.caption && (
        <div className="p-3">
          <p className="text-sm">
            <span className="font-semibold mr-2">{authorProfile?.displayName || 'User'}</span>
            {post.caption}
          </p>
        </div>
      )}
    </div>
  );
}

