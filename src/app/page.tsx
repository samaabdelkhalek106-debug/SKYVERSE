'use client';

import { useState, useEffect } from 'react';
import AppShell from '@/components/layout/AppShell';
import CommunityCard from '@/components/community/CommunityCard';
import { store } from '@/lib/store';
import { Community } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

export default function Home() {
  const [communities, setCommunities] = useState<Community[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching
    const timer = setTimeout(() => {
      setCommunities(store.getCommunities());
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AppShell userRole="admin">
      <div className="px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold font-headline text-accent mb-2">Welcome to SKYVERSE</h1>
          <p className="text-muted-foreground">Connect with your favorite artists from CIEL Entertainment.</p>
        </div>

        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold font-headline text-primary">Trending Communities</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {isLoading ? (
              Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-64 rounded-2xl bg-white p-4 shadow-sm animate-pulse">
                  <Skeleton className="h-32 w-full rounded-xl mb-4" />
                  <Skeleton className="h-6 w-3/4 mb-2" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              ))
            ) : (
              communities.map(community => (
                <CommunityCard key={community.id} community={community} />
              ))
            )}
          </div>
        </section>
      </div>
    </AppShell>
  );
}
