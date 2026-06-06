'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import AppShell from '@/components/layout/AppShell';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { store } from '@/lib/store';
import { Community, Post, UserProfile, Member, DMRequest } from '@/lib/types';
import PostCard from '@/components/community/PostCard';
import { Button } from '@/components/ui/button';
import { PenSquare, Send, Radio, MessageCircle, Star, Users } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { moderateContent } from '@/ai/flows/admin-content-moderation';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card } from '@/components/ui/card';

export default function CommunityPage() {
  const params = useParams();
  const router = useRouter();
  const communityId = params.id as string;
  const { toast } = useToast();

  const [community, setCommunity] = useState<Community | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [newPostContent, setNewPostContent] = useState('');
  const [activeTab, setActiveTab] = useState('highlight');
  const [isLoading, setIsLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);

  useEffect(() => {
    const user = store.getUser('user-kael') || store.getUser('fan-1');
    if (user) setCurrentUser(user);

    const comm = store.getCommunity(communityId);
    if (comm) {
      setCommunity(comm);
      setPosts(store.getPosts(communityId));
    }
    setIsLoading(false);
  }, [communityId]);

  const handlePostSubmit = async () => {
    if (!newPostContent.trim() || !currentUser) return;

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

    const isArtist = currentUser.role === 'artist';
    
    const newPost: Post = {
      id: Math.random().toString(36).substr(2, 9),
      communityId,
      authorId: currentUser.id,
      authorName: currentUser.username,
      authorRole: currentUser.role,
      authorAvatar: currentUser.avatarUrl,
      type: isArtist ? 'artist' : 'fan',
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
      description: isArtist ? "Artist update shared!" : "Your fan post has been shared!"
    });
  };

  const handleMessageMember = (member: Member) => {
    if (!currentUser) return;
    
    // Check if DM exists
    const existingDMs = store.getDMRequests(currentUser.id);
    const existing = existingDMs.find(dm => dm.receiverId === member.id || dm.senderId === member.id);

    if (existing) {
      router.push('/dms');
    } else {
      const newRequest: DMRequest = {
        id: Math.random().toString(36).substr(2, 9),
        senderId: currentUser.id,
        senderName: currentUser.username,
        receiverId: member.id,
        receiverName: member.name,
        receiverAvatar: member.imageUrl,
        status: 'pending',
        createdAt: new Date().toISOString()
      };
      store.addDMRequest(newRequest);
      toast({
        title: "Request Sent",
        description: `A DM request has been sent to ${member.name}.`
      });
      router.push('/dms');
    }
  };

  if (!community && !isLoading) return <div>Community not found</div>;
  if (isLoading) return <div className="p-8 text-center">Loading...</div>;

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
          
          <div className="flex gap-2 mb-6">
            <Button size="sm" variant="default" className="rounded-full px-6 bg-primary text-primary-foreground hover:opacity-90">
              Join Community
            </Button>
          </div>
        </div>

        <div className="sticky top-16 z-40 bg-background/95 backdrop-blur">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <div className="overflow-x-auto no-scrollbar border-b">
              <TabsList className="bg-transparent h-auto p-0 flex justify-start space-x-6 px-4">
                {['Highlight', 'Fan', 'Artist', 'Media', 'LIVE'].map((tab) => (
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

            <div className="max-w-2xl mx-auto py-6 px-4">
              {((activeTab === 'fan' && !userIsArtist) || (activeTab === 'artist' && userIsArtist)) && (
                <div className="bg-white rounded-3xl p-4 shadow-sm mb-6 border border-primary/20">
                  <div className="flex items-center gap-2 mb-3 px-1">
                    <PenSquare className="w-4 h-4 text-accent" />
                    <span className="text-sm font-semibold text-accent">
                      {userIsArtist ? 'Write an Artist Update' : 'Share with the community'}
                    </span>
                  </div>
                  <Textarea 
                    placeholder={userIsArtist ? "What's happening, Kael?" : "Tell everyone what's on your mind..."} 
                    className="min-h-[100px] border-none focus-visible:ring-0 resize-none text-slate-700"
                    value={newPostContent}
                    onChange={(e) => setNewPostContent(e.target.value)}
                  />
                  <div className="flex justify-end pt-2 border-t mt-2">
                    <Button onClick={handlePostSubmit} className="bg-accent text-accent-foreground hover:opacity-90 rounded-full px-6">
                      <Send className="w-4 h-4 mr-2" />
                      {userIsArtist ? 'Post Update' : 'Post'}
                    </Button>
                  </div>
                </div>
              )}

              <TabsContent value="highlight" className="mt-0 space-y-8">
                <div className="bg-white rounded-3xl p-6 shadow-sm border border-primary/30">
                  <h3 className="font-headline font-bold text-lg mb-3 flex items-center gap-2 text-accent">
                    <Star className="w-5 h-5" />
                    About {community?.name}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {community?.description}
                  </p>
                </div>

                <div className="space-y-6">
                  <h3 className="font-headline font-bold text-xl flex items-center gap-2 text-accent px-2">
                    <Users className="w-6 h-6" />
                    Meet the Members
                  </h3>
                  <div className="grid grid-cols-1 gap-6">
                    {community?.members?.map((member) => (
                      <Card key={member.id} className="border-none shadow-sm rounded-3xl overflow-hidden bg-white hover:shadow-md transition-shadow border border-primary/10">
                        <div className="flex flex-col md:flex-row p-6 gap-6 items-start">
                          <Avatar className="w-24 h-24 md:w-32 md:h-32 border-4 border-primary/20 rounded-[2rem] shrink-0">
                            <AvatarImage src={member.imageUrl} className="object-cover" />
                            <AvatarFallback>{member.name[0]}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1 min-w-0 h-full flex flex-col justify-between">
                            <div>
                              <h4 className="font-bold text-2xl text-accent mb-2">{member.name}</h4>
                              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                                {member.description || "No description provided yet."}
                              </p>
                            </div>
                            <Button 
                              size="lg" 
                              variant="outline" 
                              className="rounded-full border-primary text-primary hover:bg-primary/5 w-full md:w-auto px-8"
                              onClick={() => handleMessageMember(member)}
                            >
                              <MessageCircle className="w-4 h-4 mr-2" /> Message {member.name}
                            </Button>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="fan" className="mt-0 space-y-4">
                {posts.filter(p => p.type === 'fan').length > 0 ? (
                  posts.filter(p => p.type === 'fan').map(post => (
                    <PostCard key={post.id} post={post} />
                  ))
                ) : (
                  <div className="text-center py-12 text-muted-foreground">No fan posts yet. Be the first!</div>
                )}
              </TabsContent>

              <TabsContent value="artist" className="mt-0 space-y-4">
                {posts.filter(p => p.type === 'artist').length > 0 ? (
                  posts.filter(p => p.type === 'artist').map(post => (
                    <PostCard key={post.id} post={post} />
                  ))
                ) : (
                  <div className="text-center py-12 text-muted-foreground">No artist updates yet.</div>
                )}
              </TabsContent>

              <TabsContent value="media" className="mt-0">
                <div className="grid grid-cols-2 gap-4">
                  {posts.filter(p => p.imageUrl).map(post => (
                    <div key={post.id} className="relative aspect-square rounded-2xl overflow-hidden shadow-sm group cursor-pointer">
                      <Image src={post.imageUrl!} alt="Media" fill className="object-cover group-hover:scale-105 transition-transform" />
                    </div>
                  ))}
                  {posts.filter(p => p.imageUrl).length === 0 && (
                    <div className="col-span-2 text-center py-12 text-muted-foreground">No media shared yet.</div>
                  )}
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
