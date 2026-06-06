'use client';

import { useState, useEffect, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';
import AppShell from '@/components/layout/AppShell';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/tabs'; // Note: Adjusting path to relative for clarity
import { store } from '@/lib/store';
import { Community, Post, UserProfile, Member, PostType } from '@/lib/types';
import PostCard from '@/components/community/PostCard';
import { Button } from '@/components/ui/button';
import { PenSquare, Radio, MessageCircle, Star, Users, Plus, Image as ImageIcon, Sparkles, Smile, X, Play, Music, Globe } from 'lucide-react';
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

export default function CommunityPage() {
  const params = useParams();
  const router = useRouter();
  const communityId = params.id as string;
  const { toast } = useToast();

  const [community, setCommunity] = useState<Community | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [activeTab, setActiveTab] = useState('highlight');
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [isActionOpen, setIsActionOpen] = useState(false);
  const [isLetterOpen, setIsLetterOpen] = useState(false);
  
  // Letter/Post Creator State
  const [letterContent, setLetterContent] = useState('');
  const [letterBg, setLetterBg] = useState('bg-pink-100');
  const [recipientId, setRecipientId] = useState('');
  const [attachedMedia, setAttachedMedia] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const user = store.getUser('fan-1');
    if (user) setCurrentUser(user);
    const comm = store.getCommunity(communityId);
    if (comm) {
      setCommunity(comm);
      setPosts(store.getPosts(communityId));
    }
  }, [communityId]);

  const handlePostSubmit = (type: PostType = 'fan', content: string = '', mediaUrl?: string) => {
    if (!content.trim() || !currentUser) return;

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
      letterConfig: type === 'fanletter' ? { background: letterBg } : undefined
    };

    store.addPost(newPost);
    setPosts([newPost, ...posts]);
    toast({ title: "Shared!", description: "Your content is live." });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setAttachedMedia(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const userIsArtist = currentUser?.role === 'artist';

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
          <h1 className="text-2xl font-bold font-headline mt-3 text-accent">{community?.name}</h1>
          <p className="text-sm text-muted-foreground font-medium italic mb-2">{community?.slogan}</p>
        </div>

        <div className="sticky top-16 z-40 bg-background/95 backdrop-blur">
          <ShadcnTabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <div className="overflow-x-auto no-scrollbar border-b">
              <ShadcnTabsList className="bg-transparent h-auto p-0 flex justify-start space-x-6 px-4">
                {['Highlight', 'Fan', 'Artist', 'Letters'].map((tab) => (
                  <ShadcnTabsTrigger 
                    key={tab} 
                    value={tab.toLowerCase()}
                    className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-accent data-[state=active]:text-accent rounded-none h-12 px-1 text-muted-foreground font-semibold"
                  >
                    {tab}
                  </ShadcnTabsTrigger>
                ))}
              </ShadcnTabsList>
            </div>

            <div className="max-w-2xl mx-auto py-6 px-4 pb-32">
              <ShadcnTabsContent value="highlight" className="mt-0 space-y-8">
                {/* Social Highlights Promotion */}
                {community?.socialHighlights && (
                  <div className="space-y-4">
                    <h3 className="font-headline font-bold text-xl flex items-center gap-2 text-accent">
                      <Globe className="w-6 h-6 text-primary" /> Social Highlights
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {community.socialHighlights.map((sh) => (
                        <Card key={sh.id} className="overflow-hidden rounded-2xl border-none shadow-md group cursor-pointer bg-white">
                          <div className="relative aspect-video">
                            <img src={sh.previewUrl} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                            <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                              <Play className="text-white fill-white" />
                            </div>
                            <Badge className="absolute top-2 left-2 bg-black/60 text-[10px] border-none">{sh.platform}</Badge>
                          </div>
                          <div className="p-3">
                            <h4 className="text-xs font-bold text-accent truncate">{sh.title}</h4>
                            <p className="text-[10px] text-muted-foreground truncate">{sh.url}</p>
                          </div>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}

                <div className="space-y-6">
                  <h3 className="font-headline font-bold text-xl flex items-center gap-2 text-accent">
                    <Users className="w-6 h-6" /> Meet the Members
                  </h3>
                  <div className="grid gap-6">
                    {community?.members?.map((member) => (
                      <Card key={member.id} className="border-none shadow-sm rounded-3xl overflow-hidden bg-white">
                        <div className="flex flex-col md:flex-row p-6 gap-6">
                          <Avatar className="w-24 h-24 md:w-32 md:h-32 rounded-[2rem] shrink-0 border-4 border-primary/20">
                            <AvatarImage src={member.imageUrl} className="object-cover" />
                            <AvatarFallback>{member.name[0]}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <h4 className="font-bold text-2xl text-accent">{member.name}</h4>
                            <p className="text-sm text-slate-600 mt-2 line-clamp-3 leading-relaxed">{member.description}</p>
                            <Button size="sm" variant="outline" className="mt-4 rounded-full border-primary text-primary">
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
                {posts.filter(p => p.type === 'fan').map(post => <PostCard key={post.id} post={post} />)}
              </ShadcnTabsContent>

              <ShadcnTabsContent value="artist" className="space-y-4">
                {posts.filter(p => p.type === 'artist').map(post => <PostCard key={post.id} post={post} />)}
              </ShadcnTabsContent>

              <ShadcnTabsContent value="letters" className="space-y-4">
                 {posts.filter(p => p.type === 'fanletter').map(post => <PostCard key={post.id} post={post} />)}
              </ShadcnTabsContent>
            </div>
          </ShadcnTabs>
        </div>

        {/* Floating Action Button */}
        <div className="fixed bottom-24 right-6 z-50 flex flex-col gap-4">
          <Dialog open={isLetterOpen} onOpenChange={setIsLetterOpen}>
            <DialogContent className="max-w-md rounded-3xl p-0 overflow-hidden border-none shadow-2xl">
              <div className={cn("p-6", letterBg)}>
                <DialogHeader className="mb-4">
                  <DialogTitle className="text-xl font-bold text-accent">Create Fan Letter</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                   <Select onValueChange={setRecipientId} value={recipientId}>
                      <SelectTrigger className="bg-white/60 backdrop-blur rounded-xl"><SelectValue placeholder="To Which Member?" /></SelectTrigger>
                      <SelectContent>
                        {community?.members?.map(m => <SelectItem key={m.id} value={m.id}>{m.name}</SelectItem>)}
                      </SelectContent>
                    </Select>
                    <div className="bg-white/40 rounded-2xl p-4 min-h-[150px]">
                       <Textarea 
                         value={letterContent}
                         onChange={e => setLetterContent(e.target.value)}
                         placeholder="Type your message..."
                         className="bg-transparent border-none focus-visible:ring-0 resize-none h-full"
                       />
                       {attachedMedia && (
                         <div className="relative w-16 h-16 mt-2 rounded-lg overflow-hidden">
                           <img src={attachedMedia} className="w-full h-full object-cover" />
                           <Button size="icon" variant="ghost" className="absolute top-0 right-0 h-6 w-6 bg-black/50" onClick={() => setAttachedMedia(null)}><X className="text-white w-3 h-3" /></Button>
                         </div>
                       )}
                    </div>
                    <div className="flex gap-2">
                       <Button size="sm" variant="ghost" onClick={() => fileInputRef.current?.click()} className="bg-white/20"><ImageIcon className="w-4 h-4 mr-2" /> Add Media</Button>
                       <input type="file" ref={fileInputRef} onChange={handleFileUpload} className="hidden" accept="image/*,video/*" />
                    </div>
                    <Button className="w-full bg-accent text-white" onClick={() => { handlePostSubmit('fanletter', letterContent, attachedMedia || undefined); setIsLetterOpen(false); }}>Send Letter</Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          <Dialog open={isActionOpen} onOpenChange={setIsActionOpen}>
            <DialogTrigger asChild>
              <Button size="icon" className="w-16 h-16 rounded-full shadow-2xl bg-accent text-white border-4 border-white">
                <Plus className="w-8 h-8" />
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-sm rounded-[2.5rem] p-8">
              <div className="grid gap-4">
                {userIsArtist ? (
                  <>
                    <Button className="h-16 rounded-2xl bg-primary text-accent font-bold" onClick={() => { setActiveTab('artist'); setIsActionOpen(false); }}>Artist Update</Button>
                    <Button variant="outline" className="h-16 rounded-2xl border-red-500 text-red-500 font-bold">Start LIVE</Button>
                  </>
                ) : (
                  <>
                    <Button className="h-16 rounded-2xl bg-primary text-accent font-bold" onClick={() => { setActiveTab('fan'); setIsActionOpen(false); }}>Post to Feed</Button>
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
