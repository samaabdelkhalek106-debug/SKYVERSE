import { Post } from '@/lib/types';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Heart, MessageCircle, Share2, MoreHorizontal, Download, User, Play } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { formatDistanceToNow } from 'date-fns';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

interface PostCardProps {
  post: Post;
  onLike?: (id: string) => void;
  onComment?: (id: string) => void;
}

export default function PostCard({ post, onLike, onComment }: PostCardProps) {
  const { toast } = useToast();
  const isArtist = post.authorRole === 'artist';
  const isFanLetter = post.type === 'fanletter';

  const handleDownload = () => {
    // In a real app, this would trigger a browser download. 
    // For the prototype, we simulate the action.
    toast({
      title: "Content Downloaded",
      description: "Media content saved to your device gallery."
    });
  };

  return (
    <Card className={cn(
      "mb-4 border-none shadow-sm overflow-hidden rounded-3xl border border-primary/10 transition-all",
      isFanLetter ? post.letterConfig?.background || "bg-pink-50" : "bg-white"
    )}>
      <CardHeader className="flex flex-row items-center justify-between p-4 pb-2">
        <div className="flex items-center gap-3">
          <Avatar className={isArtist ? "ring-2 ring-primary ring-offset-2" : "ring-1 ring-slate-100"}>
            <AvatarImage src={post.authorAvatar || `https://api.dicebear.com/7.x/initials/svg?seed=${post.authorName}`} />
            <AvatarFallback>{post.authorName[0]}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className={cn("font-bold text-sm", isArtist ? 'text-accent' : 'text-slate-700')}>
                {post.authorName}
              </span>
              {isArtist && (
                <Badge variant="default" className="bg-accent text-accent-foreground text-[8px] py-0 px-1.5 h-4 border-none">
                  Artist
                </Badge>
              )}
            </div>
            <span className="text-[10px] text-muted-foreground font-medium">
              {formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-1">
          {(post.imageUrl || post.videoUrl) && (
            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground rounded-full" onClick={handleDownload}>
              <Download className="w-4 h-4" />
            </Button>
          )}
          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground rounded-full">
            <MoreHorizontal className="w-4 h-4" />
          </Button>
        </div>
      </CardHeader>
      
      <CardContent className="px-4 py-2 space-y-3">
        {isFanLetter && (
          <div className="flex items-center gap-1.5 mb-2 bg-white/40 w-fit px-3 py-1 rounded-full text-xs font-bold text-accent">
            <User className="w-3 h-3" /> To: {post.recipientName}
          </div>
        )}
        <p className={cn(
          "text-sm leading-relaxed whitespace-pre-wrap",
          isFanLetter ? "text-accent/80 font-medium italic" : "text-slate-800"
        )}>
          {post.content}
        </p>
        
        {post.imageUrl && (
          <div className="relative aspect-video w-full rounded-2xl overflow-hidden mt-3 shadow-inner group">
            <Image 
              src={post.imageUrl} 
              alt="Post content" 
              fill 
              className="object-cover"
            />
          </div>
        )}

        {post.videoUrl && (
          <div className="relative aspect-video w-full rounded-2xl overflow-hidden mt-3 shadow-inner bg-black flex items-center justify-center">
            <Play className="w-12 h-12 text-white/50" />
            <span className="absolute bottom-4 right-4 bg-black/60 text-white text-[10px] px-2 py-1 rounded">VIDEO</span>
          </div>
        )}
      </CardContent>

      <CardFooter className="px-4 py-2 flex items-center gap-6 border-t border-black/5 mt-2">
        <Button 
          variant="ghost" 
          size="sm" 
          className="flex items-center gap-1.5 p-0 h-9 text-muted-foreground hover:text-red-500 hover:bg-transparent"
          onClick={() => onLike?.(post.id)}
        >
          <Heart className="w-4 h-4" />
          <span className="text-xs font-bold">{post.likes}</span>
        </Button>
        <Button 
          variant="ghost" 
          size="sm" 
          className="flex items-center gap-1.5 p-0 h-9 text-muted-foreground hover:text-accent hover:bg-transparent"
          onClick={() => onComment?.(post.id)}
        >
          <MessageCircle className="w-4 h-4" />
          <span className="text-xs font-bold">{post.commentsCount}</span>
        </Button>
        <Button variant="ghost" size="sm" className="flex items-center gap-1.5 p-0 h-9 text-muted-foreground ml-auto hover:bg-transparent">
          <Share2 className="w-4 h-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}
