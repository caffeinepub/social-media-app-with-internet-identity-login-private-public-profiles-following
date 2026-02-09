import { useState, useRef } from 'react';
import { useCreatePost } from '../hooks/useQueries';
import { validateMediaFile, validateVideoDuration, validateCaption } from '../lib/validation';
import { normalizeError } from '../lib/errors';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Card } from '@/components/ui/card';
import { Upload, Loader2, X, Image as ImageIcon, Video } from 'lucide-react';
import { toast } from 'sonner';
import { ExternalBlob, Visibility, type PostContent } from '../backend';

interface UploadPageProps {
  onUploadComplete: () => void;
}

export function UploadPage({ onUploadComplete }: UploadPageProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [caption, setCaption] = useState('');
  const [isPrivate, setIsPrivate] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const createPost = useCreatePost();

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const fileError = validateMediaFile(file);
    if (fileError) {
      toast.error(fileError);
      return;
    }

    if (file.type.startsWith('video/')) {
      const durationError = await validateVideoDuration(file);
      if (durationError) {
        toast.error(durationError);
        return;
      }
    }

    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleRemoveFile = () => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    setSelectedFile(null);
    setPreviewUrl('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedFile) {
      toast.error('Please select a file to upload');
      return;
    }

    const captionError = validateCaption(caption);
    if (captionError) {
      toast.error(captionError);
      return;
    }

    try {
      const arrayBuffer = await selectedFile.arrayBuffer();
      const bytes = new Uint8Array(arrayBuffer);
      
      const blob = ExternalBlob.fromBytes(bytes).withUploadProgress((percentage) => {
        setUploadProgress(percentage);
      });

      const content: PostContent = selectedFile.type.startsWith('video/')
        ? { __kind__: 'video', video: blob }
        : { __kind__: 'image', image: blob };

      const visibility = isPrivate ? Visibility.hidden : Visibility.visible;

      await createPost.mutateAsync({
        content,
        caption: caption.trim() || null,
        visibility,
      });

      toast.success('Post created successfully!');
      handleRemoveFile();
      setCaption('');
      setUploadProgress(0);
      onUploadComplete();
    } catch (error) {
      toast.error(normalizeError(error));
      setUploadProgress(0);
    }
  };

  const isUploading = createPost.isPending;
  const isVideo = selectedFile?.type.startsWith('video/');

  return (
    <div className="container max-w-2xl py-8">
      <h1 className="text-2xl font-bold mb-6">Create Post</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        {!selectedFile ? (
          <Card className="border-2 border-dashed">
            <label className="flex flex-col items-center justify-center py-16 cursor-pointer hover:bg-accent/50 transition-colors">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*,video/*"
                onChange={handleFileSelect}
                className="hidden"
              />
              <Upload className="h-12 w-12 text-muted-foreground mb-4" />
              <p className="text-lg font-medium mb-2">Upload a photo or video</p>
              <p className="text-sm text-muted-foreground">
                Images: JPEG, PNG, GIF, WebP • Videos: MP4, WebM, MOV (max 30s)
              </p>
            </label>
          </Card>
        ) : (
          <Card className="overflow-hidden">
            <div className="relative aspect-square bg-muted">
              {isVideo ? (
                <video src={previewUrl} controls className="w-full h-full object-cover" />
              ) : (
                <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
              )}
              <Button
                type="button"
                variant="destructive"
                size="icon"
                className="absolute top-2 right-2"
                onClick={handleRemoveFile}
              >
                <X className="h-4 w-4" />
              </Button>
              <div className="absolute bottom-2 left-2 bg-black/70 text-white px-2 py-1 rounded text-xs flex items-center gap-1">
                {isVideo ? <Video className="h-3 w-3" /> : <ImageIcon className="h-3 w-3" />}
                {selectedFile.name}
              </div>
            </div>
          </Card>
        )}

        <div className="space-y-2">
          <Label htmlFor="caption">Caption (optional)</Label>
          <Textarea
            id="caption"
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="Write a caption..."
            maxLength={2000}
            rows={4}
          />
          <p className="text-xs text-muted-foreground text-right">
            {caption.length}/2000
          </p>
        </div>

        <div className="flex items-center justify-between rounded-lg border p-4">
          <div className="space-y-0.5">
            <Label htmlFor="private-post">Private Post</Label>
            <p className="text-sm text-muted-foreground">
              Only your approved followers can see this
            </p>
          </div>
          <Switch
            id="private-post"
            checked={isPrivate}
            onCheckedChange={setIsPrivate}
          />
        </div>

        {isUploading && uploadProgress > 0 && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Uploading...</span>
              <span>{uploadProgress}%</span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-primary transition-all duration-300"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
          </div>
        )}

        <Button
          type="submit"
          className="w-full"
          disabled={!selectedFile || isUploading}
        >
          {isUploading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Creating Post...
            </>
          ) : (
            'Create Post'
          )}
        </Button>
      </form>
    </div>
  );
}

