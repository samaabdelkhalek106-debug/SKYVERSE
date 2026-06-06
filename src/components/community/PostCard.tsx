import { Post } from '@/lib/types';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Heart, MessageCircle, Share2, MoreHorizontal } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { formatDistanceToNow } from 'date-fns';
import Image from 'next/image';

interface PostCardProps {
  post: Post;
  onLike?: (id: string) => void;
  onComment?: (id: string) => void;
}

export default function PostCard({ post, onLike, onComment }: PostCardProps) {
  const isArtist = post.authorRole === 'artist';

  return (
    <Card className="mb-4 border-none shadow-sm bg-white overflow-hidden rounded-2xl">
      <CardHeader className="flex flex-row items-center justify-between p-4 pb-2">
        <div className="flex items-center gap-3">
          <Avatar className={isArtist ? "ring-2 ring-primary ring-offset-2" : ""}>
            <AvatarImage src={post.authorAvatar || `https://api.dicebear.com/7.x/initials/svg?seed=${post.authorName}`} />
            <AvatarFallback>{post.authorName[0]}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className={`font-semibold text-sm ${isArtist ? 'text-primary' : 'text-accent'}`}>{post.authorName}</span>
              {isArtist && (
                <Badge variant="default" className="bg-primary hover:bg-primary text-[8px] py-0 px-1.5 h-4 border-none">
                  Artist
                </Badge>
              )}
            </div>
            <span className="text-[10px] text-muted-foreground">
              {formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}
            </span>
          </div>
        </div>
        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
          <MoreHorizontal className="w-4 h-4" />
        </Button>
      </CardHeader>
      
      <CardContent className="px-4 py-2 space-y-3">
        <p className="text-sm leading-relaxed text-slate-800">{post.content}</p>
        {post.imageUrl && (
          <div className="relative aspect-square w-full rounded-xl overflow-hidden mt-3">
            <Image 
              src={post.imageUrl} 
              alt="Post content" 
              fill 
              className="object-cover"
            />
          </div>
        )}
      </CardContent>

      <CardFooter className="px-4 py-2 flex items-center gap-6 border-t mt-2">
        <Button 
          variant="ghost" 
          size="sm" 
          className="flex items-center gap-1.5 p-0 h-9 text-muted-foreground hover:text-red-500"
          onClick={() => onLike?.(post.id)}
        >
          <Heart className="w-4 h-4" />
          <span className="text-xs font-medium">{post.likes}</span>
        </Button>
        <Button 
          variant="ghost" 
          size="sm" 
          className="flex items-center gap-1.5 p-0 h-9 text-muted-foreground hover:text-primary"
          onClick={() => onComment?.(post.id)}
        >
          <MessageCircle className="w-4 h-4" />
          <span className="text-xs font-medium">{post.commentsCount}</span>
        </Button>
        <Button variant="ghost" size="sm" className="flex items-center gap-1.5 p-0 h-9 text-muted-foreground ml-auto">
          <Share2 className="w-4 h-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}
