export function validateDisplayName(name: string): string | null {
  if (!name || name.trim().length === 0) {
    return 'Display name is required';
  }
  if (name.trim().length < 2) {
    return 'Display name must be at least 2 characters';
  }
  if (name.trim().length > 50) {
    return 'Display name must be less than 50 characters';
  }
  return null;
}

export function validateBio(bio: string): string | null {
  if (bio.length > 500) {
    return 'Bio must be less than 500 characters';
  }
  return null;
}

export function validateCaption(caption: string): string | null {
  if (caption.length > 2000) {
    return 'Caption must be less than 2000 characters';
  }
  return null;
}

export function validateMediaFile(file: File): string | null {
  const validImageTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
  const validVideoTypes = ['video/mp4', 'video/webm', 'video/quicktime'];
  
  const isImage = validImageTypes.includes(file.type);
  const isVideo = validVideoTypes.includes(file.type);

  if (!isImage && !isVideo) {
    return 'Please upload a valid image (JPEG, PNG, GIF, WebP) or video (MP4, WebM, MOV) file';
  }

  // 50MB limit
  if (file.size > 50 * 1024 * 1024) {
    return 'File size must be less than 50MB';
  }

  return null;
}

export async function validateVideoDuration(file: File): Promise<string | null> {
  return new Promise((resolve) => {
    const video = document.createElement('video');
    video.preload = 'metadata';

    video.onloadedmetadata = () => {
      window.URL.revokeObjectURL(video.src);
      if (video.duration > 30) {
        resolve('Video must be 30 seconds or less');
      } else {
        resolve(null);
      }
    };

    video.onerror = () => {
      resolve('Unable to read video file');
    };

    video.src = URL.createObjectURL(file);
  });
}

