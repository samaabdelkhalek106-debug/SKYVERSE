'use client';

import { useState, useEffect, use } from 'react';
import { useParams } from 'next/navigation';
import AppShell from '@/components/layout/AppShell';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { store } from '@/lib/store';
import { Community, Post, FanLetter, LiveStream } from '@/lib/types';
import PostCard from '@/components/community/PostCard';
import { Button } from '@/components/ui/button';
import { PenSquare, Send, Radio, MessageCircle } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { moderateContent } from '@/ai/flows/admin-content-moderation';
import Image from 'next/image';

export default function CommunityPage() {
  const params = useParams();
  const communityId = params.id as string;
  const { toast } = useToast();

  const [community, setCommunity] = useState<Community | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [newPostContent, setNewPostContent] = useState('');
  const [activeTab, setActiveTab] = useState('highlight');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const comm = store.getCommunity(communityId);
    if (comm) {
      setCommunity(comm);
      setPosts(store.getPosts(communityId));
    }
    setIsLoading(false);
  }, [communityId]);

  const handlePostSubmit = async () => {
    if (!newPostContent.trim()) return;

    // AI Moderation
    const moderationResult = await moderateContent({
      content: newPostContent,
      contentType: 'post',
      communityGuidelines: 'Be respectful to artists and other fans. No hate speech or harassment.'
    });

    if (moderationResult.isFlagged) {
      toast({
        title: "Content Flagged",
        description: `Your post cannot be submitted: ${moderationResult.reason}`,
        variant: "destructive"
      });
      return;
    }

    const newPost: Post = {
      id: Math.random().toString(36).substr(2, 9),
      communityId,
      authorId: 'fan-1',
      authorName: 'SkyFan_99',
      authorRole: 'fan',
      type: activeTab === 'fan' ? 'fan' : 'artist',
      content: newPostContent,
      createdAt: new Date().toISOString(),
      likes: 0,
      commentsCount: 0
    };

    store.addPost(newPost);
    setPosts([newPost, ...posts]);
    setNewPostContent('');
    toast({
      title: "Success",
      description: "Your post has been shared!"
    });
  };

  if (!community && !isLoading) return <div>Community not found</div>;
  if (isLoading) return <div className="p-8 text-center">Loading...</div>;

  return (
    <AppShell userRole="fan">
      <div className="relative">
        {/* Banner */}
        <div className="relative h-48 md:h-64 w-full">
          <Image src={community?.bannerUrl || ''} alt="Banner" fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>

        {/* Community Info Overlay */}
        <div className="px-4 -mt-12 relative z-10 flex flex-col items-center">
          <div className="w-24 h-24 rounded-3xl bg-white p-1 shadow-xl border-4 border-background overflow-hidden relative">
            <Image src={community?.logoUrl || ''} alt="Logo" fill className="object-cover" />
          </div>
          <h1 className="text-2xl font-bold font-headline mt-3 text-accent">{community?.name}</h1>
          <p className="text-sm text-primary font-medium italic mb-2">{community?.slogan}</p>
          
          <div className="flex gap-2 mb-6">
            <Button size="sm" variant="default" className="rounded-full px-6 bg-primary hover:bg-primary/90">
              Join
            </Button>
            <Button size="sm" variant="outline" className="rounded-full px-4 border-primary text-primary hover:bg-primary/5">
              <MessageCircle className="w-4 h-4 mr-2" />
              Request DM
            </Button>
          </div>
        </div>

        {/* Tabs */}
        <div className="sticky top-16 z-40 bg-background/95 backdrop-blur">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <div className="overflow-x-auto no-scrollbar border-b">
              <TabsList className="bg-transparent h-auto p-0 flex justify-start space-x-6 px-4">
                {['Highlight', 'Fan', 'Artist', 'Fan Letter', 'Media', 'LIVE'].map((tab) => (
                  <TabsTrigger 
                    key={tab} 
                    value={tab.toLowerCase().replace(' ', '')}
                    className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:text-primary rounded-none h-12 px-1 text-muted-foreground font-semibold"
                  >
                    {tab}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            <div className="max-w-2xl mx-auto py-6 px-4">
              <TabsContent value="highlight" className="mt-0">
                <div className="bg-white rounded-2xl p-6 mb-6 shadow-sm border border-primary/10">
                  <h3 className="font-headline font-bold text-lg mb-3 flex items-center gap-2">
                    <PenSquare className="w-5 h-5 text-primary" />
                    Member Introduction
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
                    {community?.membersInfo}
                  </p>
                </div>
                {posts.filter(p => p.type === 'highlight' || p.type === 'announcement').map(post => (
                  <PostCard key={post.id} post={post} />
                ))}
                {/* Fallback if empty */}
                <div className="text-center py-12 text-muted-foreground">
                  No highlight content yet.
                </div>
              </TabsContent>

              <TabsContent value="fan" className="mt-0 space-y-4">
                <div className="bg-white rounded-2xl p-4 shadow-sm mb-6">
                  <Textarea 
                    placeholder="Tell everyone what's on your mind..." 
                    className="min-h-[100px] border-none focus-visible:ring-0 resize-none"
                    value={newPostContent}
                    onChange={(e) => setNewPostContent(e.target.value)}
                  />
                  <div className="flex justify-end pt-2 border-t mt-2">
                    <Button onClick={handlePostSubmit} className="bg-primary hover:bg-primary/90 rounded-full px-6">
                      <Send className="w-4 h-4 mr-2" />
                      Post
                    </Button>
                  </div>
                </div>
                {posts.filter(p => p.type === 'fan').map(post => (
                  <PostCard key={post.id} post={post} />
                ))}
              </TabsContent>

              <TabsContent value="artist" className="mt-0">
                {posts.filter(p => p.type === 'artist').length > 0 ? (
                  posts.filter(p => p.type === 'artist').map(post => (
                    <PostCard key={post.id} post={post} />
                  ))
                ) : (
                  <div className="text-center py-12 text-muted-foreground">
                    Wait for artists to post their updates!
                  </div>
                )}
              </TabsContent>

              <TabsContent value="fanletter" className="mt-0">
                <div className="bg-primary/5 rounded-3xl p-8 border-2 border-dashed border-primary/20 flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 shadow-sm">
                    <Send className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-accent mb-2">Send a Fan Letter</h3>
                  <p className="text-sm text-muted-foreground mb-6">Write something special to your idols. Only they can see this.</p>
                  <Textarea placeholder="Dear artists..." className="bg-white rounded-xl mb-4 min-h-[150px]" />
                  <Button className="w-full bg-primary hover:bg-primary/90 rounded-full h-12 text-lg">Send Letter</Button>
                </div>
              </TabsContent>

              <TabsContent value="live" className="mt-0">
                <div className="space-y-6">
                  <div className="relative aspect-video rounded-3xl overflow-hidden bg-slate-900 group cursor-pointer shadow-xl">
                    <Image 
                      src="https://picsum.photos/seed/live/800/450" 
                      alt="Live preview" 
                      fill 
                      className="object-cover opacity-60 group-hover:opacity-80 transition-opacity"
                    />
                    <div className="absolute top-4 left-4 flex items-center gap-2">
                      <Badge variant="destructive" className="animate-pulse flex items-center gap-1">
                        <Radio className="w-3 h-3" /> LIVE
                      </Badge>
                      <Badge variant="secondary" className="bg-black/40 text-white backdrop-blur border-none">
                        12.5k watching
                      </Badge>
                    </div>
                    <div className="absolute bottom-4 left-4">
                      <h4 className="text-white font-bold text-xl drop-shadow-md">Kael's Late Night Talk</h4>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
                        <Radio className="w-8 h-8 text-white" />
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-headline font-bold text-lg mb-4">Past Livestreams</h3>
                    <div className="grid grid-cols-2 gap-4">
                      {Array.from({ length: 2 }).map((_, i) => (
                        <div key={i} className="space-y-2 cursor-pointer group">
                          <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-200">
                             <Image src={`https://picsum.photos/seed/replay${i}/400/225`} alt="Replay" fill className="object-cover group-hover:scale-105 transition-transform" />
                             <span className="absolute bottom-2 right-2 bg-black/60 text-white text-[10px] px-1.5 rounded">45:12</span>
                          </div>
                          <h5 className="font-semibold text-sm line-clamp-1">Practice Room Cam #{i+1}</h5>
                          <p className="text-[10px] text-muted-foreground">2 weeks ago</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </TabsContent>
            </div>
          </Tabs>
        </div>
      </div>
    </AppShell>
  );
}
