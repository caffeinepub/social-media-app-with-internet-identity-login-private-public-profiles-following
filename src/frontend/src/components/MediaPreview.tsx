import { useState, useEffect } from 'react';
import type { PostContent } from '../backend';
import { Play } from 'lucide-react';

interface MediaPreviewProps {
  content: PostContent;
  className?: string;
}

export function MediaPreview({ content, className = '' }: MediaPreviewProps) {
  const [mediaUrl, setMediaUrl] = useState<string>('');

  useEffect(() => {
    if (content.__kind__ === 'image') {
      setMediaUrl(content.image.getDirectURL());
    } else if (content.__kind__ === 'video') {
      setMediaUrl(content.video.getDirectURL());
    }
  }, [content]);

  if (content.__kind__ === 'image') {
    return (
      <img
        src={mediaUrl}
        alt="Post content"
        className={`w-full h-full object-cover ${className}`}
      />
    );
  }

  return (
    <div className="relative w-full h-full">
      <video
        src={mediaUrl}
        controls
        className={`w-full h-full object-cover ${className}`}
        preload="metadata"
      />
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="bg-black/50 rounded-full p-3">
          <Play className="h-8 w-8 text-white fill-white" />
        </div>
      </div>
    </div>
  );
}

