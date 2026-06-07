'use client';

import { useState, useEffect, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';
import AppShell from '@/components/layout/AppShell';
import { store } from '@/lib/store';
import { Community, Post, UserProfile, Member, PostType, LiveStream, Moment } from '@/lib/types';
import PostCard from '@/components/community/PostCard';
import { Button } from '@/components/ui/button';
import { Radio, MessageCircle, Users, Plus, Image as ImageIcon, Sparkles, Smile, X, Play, Music, Globe, Video, Languages, Send, Heart, Type, Palette, MousePointer2, UserCheck, Camera, History, Share2 } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { Tabs as ShadcnTabs, TabsContent as ShadcnTabsContent, TabsList as ShadcnTabsList, TabsTrigger as ShadcnTabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

const STICKERS = ['✨', '💖', '🌸', '🧸', '☁️', '🎨', '🌟', '🍀', '🦋', '🎀'];
const BG_COLORS = [
  'bg-pink-100', 'bg-blue-100', 'bg-purple-100', 'bg-yellow-100', 'bg-green-100', 
  'bg-rose-100', 'bg-indigo-100', 'bg-amber-100', 'bg-teal-100', 'bg-slate-100'
];

export default function CommunityPage() {
  const params = useParams();
  const router = useRouter();
  const communityId = params.id as string;
  const { toast } = useToast();

  const [community, setCommunity] = useState<Community | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [moments, setMoments] = useState<Moment[]>([]);
  const [lives, setLives] = useState<LiveStream[]>([]);
  const [activeTab, setActiveTab] = useState('highlight');
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [isActionOpen, setIsActionOpen] = useState(false);
  const [isLetterOpen, setIsLetterOpen] = useState(false);
  const [isMomentViewerOpen, setIsMomentViewerOpen] = useState(false);
  const [selectedMoment, setSelectedMoment] = useState<Moment | null>(null);
  const [isTranslationEnabled, setIsTranslationEnabled] = useState(false);
  const [isJoined, setIsJoined] = useState(false);
  const [fanCount, setFanCount] = useState(12450);
  
  // Letter/Post Creator State
  const [letterContent, setLetterContent] = useState('');
  const [letterBg, setLetterBg] = useState('bg-pink-100');
  const [selectedStickers, setSelectedStickers] = useState<string[]>([]);
  const [recipientId, setRecipientId] = useState('');
  const [attachedMedia, setAttachedMedia] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const momentFileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const user = store.getUser('fan-1');
    if (user) setCurrentUser(user);
    const comm = store.getCommunity(communityId);
    if (comm) {
      setCommunity(comm);
      setPosts(store.getPosts(communityId));
      setMoments(store.getMoments(communityId));
      setLives(store.getLives().filter(l => l.communityId === communityId));
    }
  }, [communityId]);

  const handlePostSubmit = (type: PostType = 'fan', content: string = '', mediaUrl?: string) => {
    if (!content.trim() && !mediaUrl) return;
    if (!currentUser) return;
    if (!isJoined && currentUser.role !== 'admin' && currentUser.role !== 'artist') {
      toast({ title: "Join First", description: "You must join the community to post.", variant: "destructive" });
      return;
    }

    const isVideo = mediaUrl?.startsWith('data:video');

    const newPost: Post = {
      id: Math.random().toString(36).substr(2, 9),
      communityId,
      authorId: currentUser.id,
      authorName: currentUser.username,
      authorRole: currentUser.role,
      authorAvatar: currentUser.avatarUrl,
      type: type,
      content: content,
      imageUrl: isVideo ? undefined : mediaUrl,
      videoUrl: isVideo ? mediaUrl : undefined,
      createdAt: new Date().toISOString(),
      likes: 0,
      commentsCount: 0,
      recipientName: type === 'fanletter' ? community?.members?.find(m => m.id === recipientId)?.name : undefined,
      letterConfig: type === 'fanletter' ? { 
        background: letterBg,
        stickers: selectedStickers
      } : undefined
    };

    store.addPost(newPost);
    setPosts([newPost, ...posts]);
    
    // Reset state
    setLetterContent('');
    setAttachedMedia(null);
    setSelectedStickers([]);
    toast({ title: "Shared!", description: "Your content is live." });
  };

  const handleMomentSubmit = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !currentUser) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const mediaUrl = reader.result as string;
      const isVideo = file.type.startsWith('video/');

      const newMoment: Moment = {
        id: Math.random().toString(36).substr(2, 9),
        communityId,
        artistId: currentUser.id,
        artistName: currentUser.username,
        artistAvatar: currentUser.avatarUrl,
        mediaUrl,
        type: isVideo ? 'video' : 'image',
        createdAt: new Date().toISOString(),
        likes: 0,
        commentsCount: 0
      };

      store.addMoment(newMoment);
      setMoments([newMoment, ...moments]);
      toast({ title: "Moment Shared!", description: "Your 24h story is live." });
    };
    reader.readAsDataURL(file);
  };

  const handleDeletePost = (postId: string) => {
    store.deletePost(postId);
    setPosts(posts.filter(p => p.id !== postId));
    toast({ title: "Post Deleted", description: "The content has been removed by admin." });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setAttachedMedia(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const toggleSticker = (sticker: string) => {
    setSelectedStickers(prev => 
      prev.includes(sticker) ? prev.filter(s => s !== sticker) : [...prev, sticker]
    );
  };

  const handleJoinToggle = () => {
    const newState = !isJoined;
    setIsJoined(newState);
    setFanCount(prev => newState ? prev + 1 : prev - 1);
    toast({
      title: newState ? "Welcome to the family!" : "Left Community",
      description: newState ? `You are now a member of ${community?.name}.` : `You are no longer a member of ${community?.name}.`,
    });
  };

  const userIsArtist = currentUser?.role === 'artist';
  const userIsAdmin = currentUser?.role === 'admin';
  const canInteract = isJoined || userIsAdmin || userIsArtist;

  const dynamicBrandColor = community?.brandColor || '#d5e8f6';
  const dynamicAccentColor = community?.accentColor || '#092a43';
  const dynamicJoinText = community?.joinButtonText || "Join Community";
  const dynamicFanText = community?.fanLabelText || "Fans";
  const dynamicJoinTextColor = community?.joinButtonTextColor || "#092a43";
  const dynamicFanLabelTextColor = community?.fanLabelTextColor || "#64748b";

  return (
    <AppShell userRole={currentUser?.role}>
      <div className="relative">
        <div className="relative h-48 md:h-64 w-full">
          <Image src={community?.bannerUrl || ''} alt="Banner" fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>

        <div className="px-4 -mt-12 relative z-10 flex flex-col items-center">
          <div className="w-24 h-24 rounded-[2rem] bg-white p-1 shadow-xl border-4 border-background overflow-hidden relative">
            <Image src={community?.logoUrl || ''} alt="Logo" fill className="object-cover" />
          </div>
          <h1 
            className="text-2xl font-bold font-headline mt-3"
            style={{ color: community?.nameColor || '#092a43' }}
          >
            {community?.name}
          </h1>
          <p className="text-sm text-muted-foreground font-medium italic mb-2">{community?.slogan}</p>
          
          <div className="flex items-center gap-6 mt-4">
            <div className="flex flex-col items-center">
              <span className="text-xl font-bold" style={{ color: dynamicBrandColor }}>{fanCount.toLocaleString()}</span>
              <span className="text-[10px] uppercase font-black tracking-widest" style={{ color: dynamicFanLabelTextColor }}>{dynamicFanText}</span>
            </div>
            <Button 
              onClick={handleJoinToggle}
              variant={isJoined ? "outline" : "default"}
              style={!isJoined ? { backgroundColor: dynamicBrandColor, color: dynamicJoinTextColor } : { borderColor: dynamicBrandColor, color: dynamicBrandColor }}
              className={cn(
                "rounded-full px-10 h-11 font-bold shadow-lg transition-all active:scale-95",
                isJoined ? "border-2" : "hover:opacity-90"
              )}
            >
              {isJoined ? <span className="flex items-center gap-2"><UserCheck className="w-4 h-4" /> Joined</span> : dynamicJoinText}
            </Button>
          </div>
        </div>

        <div className="sticky top-16 z-40 bg-background/95 backdrop-blur mt-8">
          <ShadcnTabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <div className="overflow-x-auto no-scrollbar border-b">
              <ShadcnTabsList className="bg-transparent h-auto p-0 flex justify-start space-x-6 px-4">
                {['Highlight', 'Fan', 'Artist', 'Fan Letter', 'LIVE', 'Media'].map((tab) => (
                  <ShadcnTabsTrigger 
                    key={tab} 
                    value={tab.toLowerCase()}
                    style={activeTab === tab.toLowerCase() ? { borderBottomColor: dynamicAccentColor, color: dynamicAccentColor } : {}}
                    className={cn(
                      "data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 rounded-none h-12 px-1 text-muted-foreground font-semibold whitespace-nowrap transition-colors",
                      activeTab === tab.toLowerCase() ? "" : "hover:text-accent dark:hover:text-primary"
                    )}
                  >
                    {tab}
                  </ShadcnTabsTrigger>
                ))}
              </ShadcnTabsList>
            </div>

            <div className="max-w-2xl mx-auto py-6 px-4 pb-32">
              <ShadcnTabsContent value="highlight" className="mt-0 space-y-8">
                {community?.socialHighlights && (
                  <div className="space-y-4">
                    <h3 className="font-headline font-bold text-xl flex items-center gap-2" style={{ color: dynamicAccentColor }}>
                      <Globe className="w-6 h-6" style={{ color: dynamicBrandColor }} /> Social Highlights
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {community.socialHighlights.map((sh) => (
                        <Card key={sh.id} className="overflow-hidden rounded-2xl border-none shadow-md group cursor-pointer bg-white dark:bg-card">
                          <div className="relative aspect-video">
                            <img src={sh.previewUrl} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                            <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                              <Play className="text-white fill-white" />
                            </div>
                            <Badge className="absolute top-2 left-2 bg-black/60 text-[10px] border-none">{sh.platform}</Badge>
                          </div>
                          <div className="p-3">
                            <h4 className="text-xs font-bold truncate" style={{ color: dynamicAccentColor }}>{sh.title}</h4>
                            <p className="text-[10px] text-muted-foreground truncate">{sh.url}</p>
                          </div>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}

                <div className="space-y-6">
                  <h3 className="font-headline font-bold text-xl flex items-center gap-2" style={{ color: dynamicAccentColor }}>
                    <Users className="w-6 h-6" /> Meet the Members
                  </h3>
                  <div className="grid gap-6">
                    {community?.members?.map((member) => (
                      <Card key={member.id} className="border-none shadow-sm rounded-3xl overflow-hidden bg-white dark:bg-card">
                        <div className="flex flex-col md:flex-row p-6 gap-6">
                          <Avatar className="w-24 h-24 md:w-32 md:h-32 rounded-[2rem] shrink-0 border-4 border-primary/20">
                            <AvatarImage src={member.imageUrl} className="object-cover" />
                            <AvatarFallback>{member.name[0]}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <h4 className="font-bold text-2xl" style={{ color: dynamicAccentColor }}>{member.name}</h4>
                            <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 line-clamp-3 leading-relaxed">{member.description}</p>
                            <Button 
                              size="sm" 
                              variant="outline" 
                              style={{ borderColor: dynamicBrandColor, color: dynamicBrandColor }}
                              className="mt-4 rounded-full hover:bg-primary/10"
                            >
                              <MessageCircle className="w-4 h-4 mr-2" /> Message {member.name}
                            </Button>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>
              </ShadcnTabsContent>

              <ShadcnTabsContent value="fan" className="space-y-4">
                {posts.filter(p => p.type === 'fan').map(post => <PostCard key={post.id} post={post} onDelete={handleDeletePost} isAdmin={userIsAdmin} isMember={canInteract} />)}
                {posts.filter(p => p.type === 'fan').length === 0 && (
                  <div className="text-center py-12 text-muted-foreground">No fan posts yet. Be the first!</div>
                )}
              </ShadcnTabsContent>

              <ShadcnTabsContent value="artist" className="space-y-6">
                {/* Moments / Stories Section */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between px-1">
                    <h3 className="font-bold text-lg flex items-center gap-2" style={{ color: dynamicAccentColor }}>
                      <History className="w-5 h-5" style={{ color: dynamicBrandColor }} /> Moments
                    </h3>
                  </div>
                  <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar px-1">
                    {userIsArtist && (
                      <div className="flex flex-col items-center gap-2 shrink-0">
                        <button 
                          onClick={() => momentFileInputRef.current?.click()}
                          style={{ borderColor: dynamicBrandColor }}
                          className="w-16 h-16 rounded-full border-2 border-dashed flex items-center justify-center bg-primary/5 hover:bg-primary/10 transition-colors"
                        >
                          <Camera className="w-6 h-6" style={{ color: dynamicBrandColor }} />
                        </button>
                        <span className="text-[10px] font-bold text-muted-foreground">Add</span>
                        <input type="file" ref={momentFileInputRef} className="hidden" accept="image/*,video/*" onChange={handleMomentSubmit} />
                      </div>
                    )}
                    {moments.map(moment => (
                      <div 
                        key={moment.id} 
                        className="flex flex-col items-center gap-2 shrink-0 cursor-pointer"
                        onClick={() => { setSelectedMoment(moment); setIsMomentViewerOpen(true); }}
                      >
                        <div className="w-16 h-16 rounded-full p-0.5 bg-gradient-to-tr from-yellow-400 to-primary ring-2 ring-background">
                          <Avatar className="w-full h-full border-2 border-background">
                            <AvatarImage src={moment.artistAvatar} className="object-cover" />
                            <AvatarFallback>{moment.artistName[0]}</AvatarFallback>
                          </Avatar>
                        </div>
                        <span className="text-[10px] font-bold truncate w-16 text-center" style={{ color: dynamicAccentColor }}>{moment.artistName}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Artist Feed Posts */}
                <div className="space-y-4 pt-4 border-t">
                  {posts.filter(p => p.type === 'artist').map(post => <PostCard key={post.id} post={post} onDelete={handleDeletePost} isAdmin={userIsAdmin} isMember={canInteract} />)}
                </div>
              </ShadcnTabsContent>

              <ShadcnTabsContent value="fan letter" className="space-y-4">
                 {posts.filter(p => p.type === 'fanletter').map(post => <PostCard key={post.id} post={post} onDelete={handleDeletePost} isAdmin={userIsAdmin} isMember={canInteract} />)}
                 {posts.filter(p => p.type === 'fanletter').length === 0 && (
                  <div className="text-center py-12 text-muted-foreground">No fan letters yet. Send one to your idol!</div>
                )}
              </ShadcnTabsContent>

              <ShadcnTabsContent value="live" className="space-y-8">
                <div className="space-y-4">
                   <h3 className="font-bold text-lg flex items-center gap-2" style={{ color: dynamicAccentColor }}>
                     <Radio className="w-5 h-5 text-red-500 animate-pulse" /> Live Now
                   </h3>
                   {lives.filter(l => l.isLive).map(live => (
                     <Card key={live.id} className="relative aspect-video rounded-3xl overflow-hidden group cursor-pointer border-none shadow-xl bg-black">
                       <Image src={live.thumbnailUrl} alt={live.title} fill className="object-cover opacity-80" />
                       <div className="absolute inset-0 bg-black/20" />
                       <div className="absolute top-4 left-4"><Badge variant="destructive">LIVE</Badge></div>
                       <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                         <div className="w-16 h-16 bg-white/30 backdrop-blur rounded-full flex items-center justify-center border border-white/50">
                           <Play className="w-8 h-8 text-white fill-white" />
                         </div>
                       </div>
                       <div className="absolute bottom-6 left-6 right-6">
                         <h4 className="text-xl font-bold text-white drop-shadow-md">{live.title}</h4>
                         <p className="text-white/80 font-medium">{live.artistName}</p>
                       </div>
                     </Card>
                   ))}
                   {lives.filter(l => l.isLive).length === 0 && (
                     <p className="text-center text-muted-foreground py-8 bg-slate-50 dark:bg-card rounded-3xl">No one is live right now. Stay tuned!</p>
                   )}
                </div>

                <div className="space-y-4">
                   <h3 className="font-bold text-lg flex items-center gap-2" style={{ color: dynamicAccentColor }}>
                     <Video className="w-5 h-5" /> Past Streams Archive
                   </h3>
                   <div className="grid gap-6">
                     {lives.filter(l => !l.isLive).map(past => (
                       <Card key={past.id} className="bg-white dark:bg-card rounded-3xl overflow-hidden border-none shadow-sm flex flex-col">
                         <div className="relative aspect-video">
                           <img src={past.thumbnailUrl} className="w-full h-full object-cover" />
                           <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                             <Play className="w-10 h-10 text-white fill-white" />
                           </div>
                           {past.hasTranslation && (
                             <Badge className="absolute top-4 right-4 bg-primary text-accent border-none font-bold">
                               <Languages className="w-3 h-3 mr-1" /> AI Translated
                             </Badge>
                           )}
                         </div>
                         <div className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                           <div>
                             <h4 className="font-bold" style={{ color: dynamicAccentColor }}>{past.title}</h4>
                             <p className="text-xs text-muted-foreground">{past.artistName} • Recorded Session</p>
                           </div>
                           <div className="flex items-center gap-3 bg-slate-50 dark:bg-accent/10 p-2 rounded-2xl">
                             <Label htmlFor={`translation-${past.id}`} className="text-xs font-bold cursor-pointer">Translation</Label>
                             <Switch 
                               id={`translation-${past.id}`} 
                               checked={isTranslationEnabled} 
                               onCheckedChange={setIsTranslationEnabled}
                             />
                           </div>
                         </div>
                         {isTranslationEnabled && past.hasTranslation && (
                           <div className="px-5 pb-5 pt-0">
                             <div className="bg-primary/10 border border-primary/20 p-4 rounded-2xl text-xs leading-relaxed italic" style={{ color: dynamicAccentColor }}>
                               <p className="font-bold mb-1 flex items-center gap-1"><Languages className="w-3 h-3" /> Real-time Subtitles:</p>
                               "I'm so glad everyone could join today! This concert meant the world to us and we can't wait to see you again soon..."
                             </div>
                           </div>
                         )}
                       </Card>
                     ))}
                   </div>
                </div>
              </ShadcnTabsContent>

              <ShadcnTabsContent value="media" className="space-y-4">
                {userIsAdmin && (
                  <Card className="p-4 rounded-3xl border-dashed border-2 bg-primary/5 mb-4" style={{ borderColor: `${dynamicBrandColor}66` }}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: dynamicBrandColor }}>
                          <ImageIcon className="w-5 h-5" style={{ color: dynamicAccentColor }} />
                        </div>
                        <div>
                          <p className="font-bold text-sm">Post Official Media</p>
                          <p className="text-xs text-muted-foreground">Admins only can post here.</p>
                        </div>
                      </div>
                      <Button onClick={() => setIsActionOpen(true)} className="rounded-full text-white h-10 px-6" style={{ backgroundColor: dynamicAccentColor }}>Upload</Button>
                    </div>
                  </Card>
                )}
                {posts.filter(p => p.type === 'media').map(post => <PostCard key={post.id} post={post} onDelete={handleDeletePost} isAdmin={userIsAdmin} isMember={canInteract} />)}
              </ShadcnTabsContent>
            </div>
          </ShadcnTabs>
        </div>

        {/* Moment Viewer Dialog */}
        <Dialog open={isMomentViewerOpen} onOpenChange={setIsMomentViewerOpen}>
          <DialogContent className="max-w-[100vw] h-[100vh] md:max-w-md md:h-[80vh] p-0 border-none bg-black overflow-hidden rounded-none md:rounded-[2.5rem] flex flex-col">
            {selectedMoment && (
              <>
                <div className="absolute top-4 left-4 right-4 z-50 flex items-center gap-3">
                  <Avatar className="w-10 h-10 border border-white/20">
                    <AvatarImage src={selectedMoment.artistAvatar} />
                  </Avatar>
                  <div className="flex-1">
                    <p className="text-white text-sm font-bold">{selectedMoment.artistName}</p>
                    <p className="text-white/60 text-[10px]">Artist Moment</p>
                  </div>
                  <Button variant="ghost" size="icon" className="text-white hover:bg-white/10" onClick={() => setIsMomentViewerOpen(false)}>
                    <X className="w-6 h-6" />
                  </Button>
                </div>
                
                <div className="flex-1 relative">
                  {selectedMoment.type === 'image' ? (
                    <Image src={selectedMoment.mediaUrl} alt="Moment" fill className="object-contain" />
                  ) : (
                    <video src={selectedMoment.mediaUrl} controls autoPlay className="w-full h-full object-contain" />
                  )}
                </div>

                <div className="absolute bottom-10 right-4 z-50 flex flex-col gap-6 items-center">
                  <div className="flex flex-col items-center gap-1">
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md text-white hover:bg-white/20"
                      onClick={() => {
                        if (!canInteract) {
                          toast({ title: "Join First", description: "Join to like moments!", variant: "destructive" });
                          return;
                        }
                        toast({ title: "Moment Liked!", description: `Support sent to ${selectedMoment.artistName}` });
                      }}
                    >
                      <Heart className={cn("w-6 h-6", isJoined ? "fill-red-500 text-red-500" : "")} />
                    </Button>
                    <span className="text-white text-[10px] font-bold">{selectedMoment.likes}</span>
                  </div>
                  
                  <div className="flex flex-col items-center gap-1">
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md text-white hover:bg-white/20"
                      onClick={() => {
                        if (!canInteract) {
                          toast({ title: "Join First", description: "Join to comment on moments!", variant: "destructive" });
                          return;
                        }
                        toast({ title: "Comments", description: "Opening moment comment section..." });
                      }}
                    >
                      <MessageCircle className="w-6 h-6" />
                    </Button>
                    <span className="text-white text-[10px] font-bold">{selectedMoment.commentsCount}</span>
                  </div>
                  
                  <Button variant="ghost" size="icon" className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md text-white hover:bg-white/20">
                    <Share2 className="w-6 h-6" />
                  </Button>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>

        {/* Floating Action Button */}
        <div className="fixed bottom-24 right-6 z-50 flex flex-col gap-4">
          <Dialog open={isLetterOpen} onOpenChange={setIsLetterOpen}>
            <DialogContent className="max-w-md rounded-[2.5rem] p-0 overflow-hidden border-none shadow-2xl">
              <div className={cn("p-8 transition-colors duration-500", letterBg)}>
                <DialogHeader className="mb-6">
                  <DialogTitle className="text-2xl font-bold text-accent flex items-center gap-2">
                    <Sparkles className="w-6 h-6 text-primary" /> Create Fan Letter
                  </DialogTitle>
                </DialogHeader>
                
                <div className="space-y-6">
                   <div className="space-y-2">
                     <Label className="font-bold text-accent/70 ml-1">To Which Member?</Label>
                     <Select onValueChange={setRecipientId} value={recipientId}>
                        <SelectTrigger className="bg-white/60 backdrop-blur rounded-2xl h-12 border-none shadow-sm"><SelectValue placeholder="Choose a member" /></SelectTrigger>
                        <SelectContent className="rounded-2xl">
                          {community?.members?.map(m => <SelectItem key={m.id} value={m.id}>{m.name}</SelectItem>)}
                        </SelectContent>
                      </Select>
                   </div>

                    <div className="bg-white/40 backdrop-blur-md rounded-[2rem] p-6 min-h-[220px] shadow-inner relative overflow-hidden group">
                       <div className="absolute top-4 right-4 flex gap-2">
                         {selectedStickers.map((s, i) => (
                           <span key={i} className="text-2xl animate-bounce" style={{ animationDelay: `${i * 0.2}s` }}>{s}</span>
                         ))}
                       </div>
                       <Textarea 
                         value={letterContent}
                         onChange={e => setLetterContent(e.target.value)}
                         placeholder="Pour your heart out here..."
                         className="bg-transparent border-none focus-visible:ring-0 resize-none h-full text-lg font-medium placeholder:text-accent/30"
                       />
                       {attachedMedia && (
                         <div className="relative w-24 h-24 mt-4 rounded-2xl overflow-hidden shadow-md ring-4 ring-white/50">
                           {attachedMedia.startsWith('data:video') ? (
                             <div className="w-full h-full bg-slate-800 flex items-center justify-center"><Video className="text-white w-8 h-8" /></div>
                           ) : (
                             <img src={attachedMedia} className="w-full h-full object-cover" />
                           )}
                           <Button size="icon" variant="ghost" className="absolute top-1 right-1 h-6 w-6 bg-black/50 hover:bg-black/70 rounded-full" onClick={() => setAttachedMedia(null)}><X className="text-white w-3 h-3" /></Button>
                         </div>
                       )}
                    </div>

                    <div className="space-y-4">
                      <div className="space-y-2">
                         <Label className="font-bold text-accent/70 ml-1 flex items-center gap-1.5"><Palette className="w-4 h-4" /> Aesthetic Background</Label>
                         <div className="flex gap-2 overflow-x-auto p-2 no-scrollbar bg-white/20 rounded-2xl">
                            {BG_COLORS.map(bg => (
                              <button 
                                key={bg} 
                                onClick={() => setLetterBg(bg)}
                                className={cn("w-8 h-8 rounded-full shrink-0 border-4 transition-all hover:scale-110", bg, letterBg === bg ? 'border-accent' : 'border-white')}
                              />
                            ))}
                         </div>
                      </div>

                      <div className="space-y-2">
                         <Label className="font-bold text-accent/70 ml-1 flex items-center gap-1.5"><Smile className="w-4 h-4" /> Cute Stickers</Label>
                         <div className="flex gap-3 overflow-x-auto p-2 no-scrollbar bg-white/20 rounded-2xl">
                            {STICKERS.map(s => (
                              <button 
                                key={s} 
                                onClick={() => toggleSticker(s)}
                                className={cn("text-2xl hover:scale-125 transition-transform p-1 rounded-xl", selectedStickers.includes(s) ? 'bg-white shadow-sm' : '')}
                              >
                                {s}
                              </button>
                            ))}
                         </div>
                      </div>

                      <div className="flex gap-3">
                         <Button variant="ghost" onClick={() => fileInputRef.current?.click()} className="flex-1 rounded-2xl h-12 bg-white/30 hover:bg-white/50 border-none">
                           <ImageIcon className="w-5 h-5 mr-2 text-primary" /> Gallery
                         </Button>
                         <input type="file" ref={fileInputRef} onChange={handleFileUpload} className="hidden" accept="image/*,video/*" />
                         <Button variant="ghost" className="flex-1 rounded-2xl h-12 bg-white/30 hover:bg-white/50 border-none">
                           <Sparkles className="w-5 h-5 mr-2 text-primary" /> Elements
                         </Button>
                      </div>
                    </div>

                    <Button 
                      className="w-full bg-accent text-white h-14 rounded-3xl font-bold text-lg shadow-xl hover:opacity-90 transition-all active:scale-95" 
                      onClick={() => { handlePostSubmit('fanletter', letterContent, attachedMedia || undefined); setIsLetterOpen(false); }}
                    >
                      <Send className="w-5 h-5 mr-2" /> Send Letter
                    </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          <Dialog open={isActionOpen} onOpenChange={setIsActionOpen}>
            <DialogTrigger asChild>
              <Button size="icon" style={{ backgroundColor: dynamicAccentColor }} className="w-16 h-16 rounded-full shadow-2xl text-white border-4 border-white dark:border-background transition-transform hover:scale-110">
                <Plus className="w-8 h-8" />
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-sm rounded-[2.5rem] p-8">
              <div className="grid gap-4">
                {userIsAdmin ? (
                  <>
                    <Button style={{ backgroundColor: dynamicAccentColor }} className="h-16 rounded-2xl text-white font-bold" onClick={() => { setActiveTab('media'); setIsActionOpen(false); }}>Post Media</Button>
                    <Button variant="outline" style={{ borderColor: dynamicBrandColor, color: dynamicAccentColor }} className="h-16 rounded-2xl font-bold" onClick={() => { setActiveTab('highlight'); setIsActionOpen(false); }}>Update Highlights</Button>
                  </>
                ) : userIsArtist ? (
                  <>
                    <Button style={{ backgroundColor: dynamicBrandColor, color: dynamicAccentColor }} className="h-16 rounded-2xl font-bold" onClick={() => { setActiveTab('artist'); setIsActionOpen(false); }}>Artist Update</Button>
                    <Button variant="outline" className="h-16 rounded-2xl border-red-500 text-red-500 font-bold" onClick={() => { setActiveTab('live'); setIsActionOpen(false); }}>Start LIVE</Button>
                  </>
                ) : (
                  <>
                    <Button style={{ backgroundColor: dynamicBrandColor, color: dynamicAccentColor }} className="h-16 rounded-2xl font-bold" onClick={() => { setActiveTab('fan'); setIsActionOpen(false); }}>Post to Feed</Button>
                    <Button className="h-16 rounded-2xl bg-pink-100 text-pink-600 font-bold" onClick={() => { setIsLetterOpen(true); setIsActionOpen(false); }}>Fan Letter</Button>
                  </>
                )}
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </AppShell>
  );
}
