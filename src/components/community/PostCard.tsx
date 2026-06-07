import { Post } from '@/lib/types';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Heart, MessageCircle, Share2, MoreHorizontal, Download, User, Play, Sparkles, Trash2, Lock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { formatDistanceToNow } from 'date-fns';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

interface PostCardProps {
  post: Post;
  onLike?: (id: string) => void;
  onComment?: (id: string) => void;
  onDelete?: (id: string) => void;
  isAdmin?: boolean;
  isMember?: boolean;
}

export default function PostCard({ post, onLike, onComment, onDelete, isAdmin, isMember = true }: PostCardProps) {
  const { toast } = useToast();
  const isArtist = post.authorRole === 'artist';
  const isFanLetter = post.type === 'fanletter';

  const handleDownload = () => {
    toast({
      title: "Content Downloaded",
      description: "Media content saved to your device gallery."
    });
  };

  const handleLikeClick = () => {
    if (!isMember) {
      toast({
        title: "Join to support!",
        description: "Only members can like posts. Join this community to interact.",
        variant: "destructive"
      });
      return;
    }
    onLike?.(post.id);
  };

  const handleCommentClick = () => {
    if (!isMember) {
      toast({
        title: "Join to chat!",
        description: "Only members can comment. Join this community to join the conversation.",
        variant: "destructive"
      });
      return;
    }
    onComment?.(post.id);
  };

  return (
    <Card className={cn(
      "mb-4 border-none shadow-sm overflow-hidden rounded-[2rem] border border-primary/10 transition-all",
      isFanLetter ? cn(post.letterConfig?.background || "bg-pink-50 dark:bg-pink-900/30", "shadow-lg") : "bg-card"
    )}>
      <CardHeader className="flex flex-row items-center justify-between p-5 pb-2">
        <div className="flex items-center gap-3">
          <Avatar className={cn(
            "h-11 w-11",
            isArtist ? "ring-2 ring-primary ring-offset-2" : "ring-1 ring-slate-100 dark:ring-slate-800"
          )}>
            <AvatarImage src={post.authorAvatar || `https://api.dicebear.com/7.x/initials/svg?seed=${post.authorName}`} />
            <AvatarFallback>{post.authorName[0]}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className={cn("font-bold text-sm", isArtist ? 'text-accent dark:text-foreground' : 'text-slate-700 dark:text-slate-200')}>
                {post.authorName}
              </span>
              {isArtist && (
                <Badge variant="default" className="bg-accent dark:bg-primary text-accent-foreground dark:text-primary-foreground text-[8px] py-0 px-1.5 h-4 border-none">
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
            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground rounded-full hover:bg-black/5 dark:hover:bg-white/5" onClick={handleDownload}>
              <Download className="w-4 h-4" />
            </Button>
          )}
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground rounded-full hover:bg-black/5 dark:hover:bg-white/5">
                <MoreHorizontal className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="rounded-xl">
              <DropdownMenuItem className="text-xs font-bold gap-2">
                <Share2 className="w-3 h-3" /> Share Post
              </DropdownMenuItem>
              {isAdmin && onDelete && (
                <DropdownMenuItem 
                  className="text-xs font-bold gap-2 text-red-600 focus:text-red-600 focus:bg-red-50 dark:focus:bg-red-950"
                  onClick={() => onDelete(post.id)}
                >
                  <Trash2 className="w-3 h-3" /> Delete Post
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>
      
      <CardContent className="px-6 py-2 relative">
        {isFanLetter && post.letterConfig?.stickers && (
          <div className="absolute top-0 right-6 flex gap-1 pointer-events-none opacity-60">
            {post.letterConfig.stickers.map((s, i) => (
              <span key={i} className="text-xl rotate-12">{s}</span>
            ))}
          </div>
        )}

        {isFanLetter && (
          <div className="flex items-center gap-1.5 mb-3 bg-white/40 dark:bg-white/10 backdrop-blur-sm w-fit px-4 py-1.5 rounded-full text-xs font-bold text-accent dark:text-foreground shadow-sm">
            <User className="w-3.5 h-3.5" /> To: {post.recipientName}
          </div>
        )}
        
        <p className={cn(
          "text-sm leading-relaxed whitespace-pre-wrap",
          isFanLetter ? "text-accent/80 dark:text-foreground/80 font-medium italic text-lg" : "text-slate-800 dark:text-slate-200"
        )}>
          {post.content}
        </p>
        
        {post.imageUrl && (
          <div className="relative aspect-video w-full rounded-[1.5rem] overflow-hidden mt-4 shadow-md group">
            <Image 
              src={post.imageUrl} 
              alt="Post content" 
              fill 
              className="object-cover"
            />
          </div>
        )}

        {post.videoUrl && (
          <div className="relative aspect-video w-full rounded-[1.5rem] overflow-hidden mt-4 shadow-md bg-black flex items-center justify-center">
            <Play className="w-12 h-12 text-white/50" />
            <span className="absolute bottom-4 right-4 bg-black/60 text-white text-[10px] px-2 py-1 rounded">VIDEO</span>
          </div>
        )}
      </CardContent>

      <CardFooter className={cn(
        "px-6 py-4 flex items-center gap-6 mt-2",
        isFanLetter ? "bg-black/5 dark:bg-white/5" : "border-t dark:border-white/5"
      )}>
        <Button 
          variant="ghost" 
          size="sm" 
          className="flex items-center gap-1.5 p-0 h-9 text-muted-foreground hover:text-red-500 hover:bg-transparent"
          onClick={handleLikeClick}
        >
          {isMember ? <Heart className="w-4 h-4" /> : <Lock className="w-3.5 h-3.5 opacity-50" />}
          <span className="text-xs font-bold">{post.likes}</span>
        </Button>
        <Button 
          variant="ghost" 
          size="sm" 
          className="flex items-center gap-1.5 p-0 h-9 text-muted-foreground hover:text-accent dark:hover:text-primary hover:bg-transparent"
          onClick={handleCommentClick}
        >
          {isMember ? <MessageCircle className="w-4 h-4" /> : <Lock className="w-3.5 h-3.5 opacity-50" />}
          <span className="text-xs font-bold">{post.commentsCount}</span>
        </Button>
        {isFanLetter && (
           <Badge variant="ghost" className="ml-auto text-accent/40 dark:text-foreground/40 text-[10px] font-bold">
             <Sparkles className="w-3 h-3 mr-1" /> Fan Letter
           </Badge>
        )}
        {!isFanLetter && (
          <Button variant="ghost" size="sm" className="flex items-center gap-1.5 p-0 h-9 text-muted-foreground ml-auto hover:bg-transparent">
            <Share2 className="w-4 h-4" />
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
