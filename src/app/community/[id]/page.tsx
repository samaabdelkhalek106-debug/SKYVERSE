'use client';

import { useState, useEffect, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';
import AppShell from '@/components/layout/AppShell';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { store } from '@/lib/store';
import { Community, Post, UserProfile, Member, PostType } from '@/lib/types';
import PostCard from '@/components/community/PostCard';
import { Button } from '@/components/ui/button';
import { PenSquare, Send, Radio, MessageCircle, Star, Users, Plus, Image as ImageIcon, Sparkles, Smile, X, Download, Play, Music } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { moderateContent } from '@/ai/flows/admin-content-moderation';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';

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
  
  // Letter Creator State
  const [letterContent, setLetterContent] = useState('');
  const [letterBg, setLetterBg] = useState('bg-pink-100');
  const [recipientId, setRecipientId] = useState('');
  const [attachedImage, setAttachedImage] = useState<string | null>(null);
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

  const handlePostSubmit = async (type: PostType = 'fan', content: string = '', imageUrl?: string) => {
    if (!content.trim() || !currentUser) return;

    const newPost: Post = {
      id: Math.random().toString(36).substr(2, 9),
      communityId,
      authorId: currentUser.id,
      authorName: currentUser.username,
      authorRole: currentUser.role,
      authorAvatar: currentUser.avatarUrl,
      type: type,
      content: content,
      imageUrl: imageUrl,
      createdAt: new Date().toISOString(),
      likes: 0,
      commentsCount: 0,
      recipientName: type === 'fanletter' ? community?.members?.find(m => m.id === recipientId)?.name : undefined,
      letterConfig: type === 'fanletter' ? { background: letterBg } : undefined
    };

    store.addPost(newPost);
    setPosts([newPost, ...posts]);
    toast({ title: "Success", description: "Shared with the community!" });
  };

  const handleStartLive = (memberId: string) => {
    const member = community?.members?.find(m => m.id === memberId);
    toast({ title: "LIVE Started", description: `${member?.name} is now LIVE!` });
    router.push('/');
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setAttachedImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const letterBgs = [
    { id: 'bg-pink-100', color: 'bg-pink-100' },
    { id: 'bg-blue-100', color: 'bg-blue-100' },
    { id: 'bg-purple-100', color: 'bg-purple-100' },
    { id: 'bg-yellow-100', color: 'bg-yellow-100' },
    { id: 'bg-slate-100', color: 'bg-slate-100' },
  ];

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
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <div className="overflow-x-auto no-scrollbar border-b">
              <TabsList className="bg-transparent h-auto p-0 flex justify-start space-x-6 px-4">
                {['Highlight', 'Fan', 'Artist', 'Letters', 'LIVE'].map((tab) => (
                  <TabsTrigger 
                    key={tab} 
                    value={tab.toLowerCase().replace(' ', '')}
                    className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-accent data-[state=active]:text-accent rounded-none h-12 px-1 text-muted-foreground font-semibold"
                  >
                    {tab}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            <div className="max-w-2xl mx-auto py-6 px-4 pb-32">
              <TabsContent value="highlight" className="mt-0 space-y-8">
                {/* Social Highlights */}
                {community?.socialHighlights && (
                  <div className="space-y-4">
                    <h3 className="font-headline font-bold text-xl flex items-center gap-2 text-accent px-2">
                      <Music className="w-6 h-6 text-primary" /> Social Highlights
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                      {community.socialHighlights.map((sh, i) => (
                        <Card key={i} className="overflow-hidden rounded-2xl border-none shadow-md group cursor-pointer">
                          <div className="relative aspect-video">
                            <Image src={sh.previewUrl} alt="Preview" fill className="object-cover" />
                            <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                              <Play className="text-white fill-white" />
                            </div>
                            <Badge className="absolute top-2 left-2 bg-black/50 text-[10px] border-none">{sh.platform}</Badge>
                          </div>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}

                <div className="space-y-6">
                  <h3 className="font-headline font-bold text-xl flex items-center gap-2 text-accent px-2">
                    <Users className="w-6 h-6" /> Meet the Members
                  </h3>
                  <div className="grid grid-cols-1 gap-6">
                    {community?.members?.map((member) => (
                      <Card key={member.id} className="border-none shadow-sm rounded-3xl overflow-hidden bg-white border border-primary/10">
                        <div className="flex flex-col md:flex-row p-6 gap-6 items-start">
                          <Avatar className="w-24 h-24 md:w-32 md:h-32 border-4 border-primary/20 rounded-[2rem] shrink-0">
                            <AvatarImage src={member.imageUrl} className="object-cover" />
                            <AvatarFallback>{member.name[0]}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1 min-w-0">
                            <div className="flex justify-between items-center mb-2">
                               <h4 className="font-bold text-2xl text-accent">{member.name}</h4>
                               {userIsArtist && member.id === currentUser.id && (
                                 <div className="flex gap-2">
                                   <Button size="sm" onClick={() => handleStartLive(member.id)} variant="outline" className="rounded-full border-red-500 text-red-500 hover:bg-red-50">
                                     <Radio className="w-3 h-3 mr-1" /> LIVE
                                   </Button>
                                   <Button size="sm" onClick={() => setActiveTab('artist')} className="rounded-full bg-accent">
                                     <PenSquare className="w-3 h-3 mr-1" /> Post
                                   </Button>
                                 </div>
                               )}
                            </div>
                            <p className="text-sm text-slate-600 leading-relaxed mb-4">
                              {member.description || "The heart of CIEL Entertainment's vision."}
                            </p>
                            <Button size="lg" variant="outline" className="rounded-full border-primary text-primary w-full md:w-auto px-8">
                              <MessageCircle className="w-4 h-4 mr-2" /> Message {member.name}
                            </Button>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="fan" className="space-y-4">
                {posts.filter(p => p.type === 'fan').map(post => <PostCard key={post.id} post={post} />)}
              </TabsContent>

              <TabsContent value="artist" className="space-y-4">
                {posts.filter(p => p.type === 'artist').map(post => <PostCard key={post.id} post={post} />)}
              </TabsContent>

              <TabsContent value="letters" className="space-y-4">
                 {posts.filter(p => p.type === 'fanletter').map(post => <PostCard key={post.id} post={post} />)}
              </TabsContent>
            </div>
          </Tabs>
        </div>

        {/* Floating Action Button */}
        <div className="fixed bottom-24 right-6 z-50 flex flex-col gap-4">
          <Dialog open={isLetterOpen} onOpenChange={setIsLetterOpen}>
            <DialogContent className="max-w-md rounded-3xl p-0 overflow-hidden border-none shadow-2xl">
              <div className={cn("p-6 transition-colors duration-500", letterBg)}>
                <DialogHeader className="mb-4">
                  <DialogTitle className="text-2xl font-bold font-headline text-accent flex items-center gap-2">
                    <Sparkles className="w-6 h-6" /> Create Fan Letter
                  </DialogTitle>
                </DialogHeader>
                
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase text-accent/60">To Which Member?</label>
                    <Select onValueChange={setRecipientId} value={recipientId}>
                      <SelectTrigger className="rounded-xl border-none bg-white/60 backdrop-blur">
                        <SelectValue placeholder="Select member" />
                      </SelectTrigger>
                      <SelectContent>
                        {community?.members?.map(m => (
                          <SelectItem key={m.id} value={m.id}>{m.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="relative bg-white/40 rounded-3xl p-4 min-h-[250px] shadow-inner backdrop-blur border border-white/20">
                     <Textarea 
                       value={letterContent}
                       onChange={e => setLetterContent(e.target.value)}
                       placeholder="Write your beautiful message here..."
                       className="border-none bg-transparent focus-visible:ring-0 text-accent font-medium text-lg min-h-[180px] resize-none"
                     />
                     {attachedImage && (
                       <div className="relative w-20 h-20 rounded-xl overflow-hidden mt-2 border-2 border-white">
                         <Image src={attachedImage} alt="Attachment" fill className="object-cover" />
                         <button onClick={() => setAttachedImage(null)} className="absolute top-1 right-1 bg-black/50 rounded-full p-1"><X className="w-3 h-3 text-white" /></button>
                       </div>
                     )}
                  </div>

                  <div className="space-y-3">
                     <div className="flex items-center justify-between">
                        <span className="text-xs font-bold uppercase text-accent/60">Aesthetic Touches</span>
                        <div className="flex gap-2">
                           {letterBgs.map(bg => (
                             <button key={bg.id} onClick={() => setLetterBg(bg.color)} className={cn("w-6 h-6 rounded-full border-2", bg.color, letterBg === bg.color ? "border-accent" : "border-white")} />
                           ))}
                        </div>
                     </div>
                     <div className="flex gap-2 overflow-x-auto no-scrollbar py-2">
                        <Button variant="ghost" size="icon" className="rounded-full bg-white/40"><Smile className="w-4 h-4" /></Button>
                        <Button variant="ghost" size="icon" className="rounded-full bg-white/40" onClick={() => fileInputRef.current?.click()}><ImageIcon className="w-4 h-4" /></Button>
                        <input type="file" ref={fileInputRef} className="hidden" onChange={handleFileUpload} accept="image/*" />
                     </div>
                  </div>

                  <Button 
                    className="w-full h-14 rounded-full bg-accent text-white font-bold text-lg shadow-lg hover:opacity-90"
                    onClick={() => {
                      handlePostSubmit('fanletter', letterContent, attachedImage || undefined);
                      setIsLetterOpen(false);
                      setLetterContent('');
                      setAttachedImage(null);
                    }}
                  >
                    Send to {community?.members?.find(m => m.id === recipientId)?.name || '...'}
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          <Dialog open={isActionOpen} onOpenChange={setIsActionOpen}>
            <DialogTrigger asChild>
              <Button size="icon" className="w-16 h-16 rounded-full shadow-2xl bg-accent text-white hover:scale-105 transition-transform border-4 border-white">
                <Plus className="w-8 h-8" />
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-sm rounded-[2.5rem] p-8 border-none shadow-2xl">
              <DialogHeader>
                <DialogTitle className="text-center text-2xl font-bold text-accent">What's on your mind?</DialogTitle>
              </DialogHeader>
              <div className="grid gap-4 pt-4">
                {userIsArtist ? (
                  <>
                    <Button className="h-16 rounded-2xl bg-primary text-accent font-bold text-lg border-2 border-primary" onClick={() => { setActiveTab('artist'); setIsActionOpen(false); }}>
                      <PenSquare className="w-5 h-5 mr-3" /> Artist Post
                    </Button>
                    <Button className="h-16 rounded-2xl variant-outline border-2 border-red-500 text-red-500 font-bold text-lg" onClick={() => setIsActionOpen(false)}>
                      <Radio className="w-5 h-5 mr-3" /> Start LIVE
                    </Button>
                  </>
                ) : (
                  <>
                    <Button className="h-16 rounded-2xl bg-primary text-accent font-bold text-lg" onClick={() => { setActiveTab('fan'); setIsActionOpen(false); }}>
                      <PenSquare className="w-5 h-5 mr-3" /> Fan Post
                    </Button>
                    <Button className="h-16 rounded-2xl bg-pink-100 text-pink-600 font-bold text-lg border-2 border-pink-200" onClick={() => { setIsLetterOpen(true); setIsActionOpen(false); }}>
                      <Sparkles className="w-5 h-5 mr-3" /> Fan Letter
                    </Button>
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
