'use client';

import { useState, useEffect } from 'react';
import AppShell from '@/components/layout/AppShell';
import CommunityCard from '@/components/community/CommunityCard';
import PostCard from '@/components/community/PostCard';
import { store } from '@/lib/store';
import { Community, Post, LiveStream } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Radio, Star, Image as ImageIcon, MessageSquare, ChevronRight, Play } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  const [communities, setCommunities] = useState<Community[]>([]);
  const [announcements, setAnnouncements] = useState<Post[]>([]);
  const [mediaPosts, setMediaPosts] = useState<Post[]>([]);
  const [liveStreams, setLiveStreams] = useState<LiveStream[]>([]);
  const [heroImageUrl, setHeroImageUrl] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching
    const timer = setTimeout(() => {
      setCommunities(store.getCommunities());
      const allPosts = store.getAllPosts();
      setAnnouncements(allPosts.filter(p => p.type === 'announcement' || p.type === 'artist').slice(0, 3));
      // Media includes images OR videos
      setMediaPosts(allPosts.filter(p => p.imageUrl || p.videoUrl).slice(0, 6));
      setLiveStreams(store.getLives().filter(l => l.isLive));
      setHeroImageUrl(store.getHeroImageUrl());
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AppShell>
      <div className="px-4 py-8 space-y-12">
        {/* Hero Section */}
        <section className="relative h-[300px] md:h-[400px] rounded-[3rem] overflow-hidden bg-accent shadow-2xl">
          {heroImageUrl ? (
            <Image 
              src={heroImageUrl} 
              alt="Skyverse Hero" 
              fill 
              className="object-cover opacity-60"
            />
          ) : (
            <div className="w-full h-full bg-slate-800" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-accent via-accent/40 to-transparent" />
          <div className="absolute bottom-10 left-10 right-10">
            <h1 className="text-4xl md:text-6xl font-bold font-headline text-white mb-4 drop-shadow-lg">
              Reach the Sky with Your Idols
            </h1>
            <p className="text-white/80 text-lg md:text-xl font-medium max-w-2xl drop-shadow-md">
              Connect directly with CIEL Entertainment artists, watch exclusive lives, and join a global fandom.
            </p>
          </div>
        </section>

        {/* Live Now Section */}
        {liveStreams.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-6 px-2">
              <h2 className="text-2xl font-bold font-headline text-accent flex items-center gap-2">
                <Radio className="w-6 h-6 text-red-500 animate-pulse" />
                Live Now
              </h2>
            </div>
            <div className="flex gap-6 overflow-x-auto pb-4 no-scrollbar">
              {liveStreams.map(live => (
                <Link key={live.id} href={`/community/${live.communityId}`} className="shrink-0 w-[280px] md:w-[350px]">
                  <div className="relative aspect-video rounded-3xl overflow-hidden shadow-lg group">
                    <Image src={live.thumbnailUrl} alt={live.title} fill className="object-cover group-hover:scale-105 transition-transform" />
                    <div className="absolute inset-0 bg-black/20" />
                    <div className="absolute top-4 left-4">
                      <Badge variant="destructive" className="animate-pulse">LIVE</Badge>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-white font-bold text-lg leading-tight truncate drop-shadow-md">{live.title}</h3>
                      <p className="text-white/80 text-sm font-medium">{live.artistName}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Announcements & Trending Communities Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left: Announcements Feed */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between px-2">
              <h2 className="text-2xl font-bold font-headline text-accent flex items-center gap-2">
                <Star className="w-6 h-6 text-yellow-500" />
                Latest Announcements
              </h2>
            </div>
            <div className="space-y-4">
              {isLoading ? (
                Array.from({ length: 3 }).map((_, i) => (
                  <Skeleton key={i} className="h-40 w-full rounded-3xl" />
                ))
              ) : (
                announcements.map(post => (
                  <PostCard key={post.id} post={post} />
                ))
              )}
            </div>
          </div>

          {/* Right: Trending Communities */}
          <div className="space-y-6">
            <div className="flex items-center justify-between px-2">
              <h2 className="text-2xl font-bold font-headline text-accent">Communities</h2>
              <Link href="#" className="text-sm font-bold text-primary flex items-center gap-1 hover:underline">
                View all <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-4">
              {isLoading ? (
                Array.from({ length: 3 }).map((_, i) => (
                  <Skeleton key={i} className="h-48 w-full rounded-2xl" />
                ))
              ) : (
                communities.map(community => (
                  <CommunityCard key={community.id} community={community} />
                ))
              )}
            </div>
          </div>
        </div>

        {/* Global Media Discovery */}
        <section>
          <div className="flex items-center justify-between mb-8 px-2">
            <h2 className="text-2xl font-bold font-headline text-accent flex items-center gap-2">
              <ImageIcon className="w-6 h-6 text-primary" />
              Global Media Discovery
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {isLoading ? (
              Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="aspect-square rounded-2xl" />
              ))
            ) : (
              mediaPosts.map(post => {
                const isVideo = !!post.videoUrl;
                return (
                  <Link key={post.id} href={`/community/${post.communityId}`} className="relative aspect-square rounded-2xl overflow-hidden group shadow-md bg-slate-100">
                    <Image 
                      src={post.imageUrl || post.videoUrl || ''} 
                      alt="Discovery media" 
                      fill 
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    {isVideo && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/30 transition-colors">
                        <Play className="w-8 h-8 text-white fill-white opacity-80" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                    <div className="absolute bottom-2 left-2 right-2 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <p className="text-white text-[10px] font-bold truncate">{post.authorName}</p>
                      {isVideo && <Badge variant="secondary" className="text-[8px] h-4 px-1 bg-white/20 border-none text-white">VIDEO</Badge>}
                    </div>
                  </Link>
                );
              })
            )}
          </div>
        </section>

        {/* Join Discussion Banner */}
        <section className="bg-primary/20 p-12 rounded-[3rem] text-center border-2 border-primary/30">
          <MessageSquare className="w-12 h-12 text-primary mx-auto mb-6" />
          <h2 className="text-3xl font-bold font-headline text-accent mb-4">The conversation never stops</h2>
          <p className="text-accent/70 font-medium mb-8 max-w-xl mx-auto">
            Tens of thousands of fans are sharing letters and supporting their idols right now. Join the global SKYVERSE community.
          </p>
          <Button className="rounded-full px-12 h-14 text-lg font-bold bg-accent text-white hover:opacity-90">
            Sign Up Now
          </Button>
        </section>
      </div>
    </AppShell>
  );
}