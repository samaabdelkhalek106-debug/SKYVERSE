'use client';

import { useState } from 'react';
import AppShell from '@/components/layout/AppShell';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { MessageCircle, Send, Star, Lock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function DMPage() {
  const [hasPremium, setHasPremium] = useState(false); // Mocked subscription state

  return (
    <AppShell userRole="fan">
      <div className="flex flex-col h-[calc(100vh-128px)] md:h-[calc(100vh-160px)] px-4 py-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold font-headline text-accent">Messages</h1>
          <Button variant="outline" size="sm" className="rounded-full border-primary text-primary">
            Requests (2)
          </Button>
        </div>

        {!hasPremium ? (
          <div className="flex-1 flex items-center justify-center p-6 text-center">
            <Card className="max-w-md w-full p-8 border-none shadow-xl rounded-3xl bg-gradient-to-br from-primary to-accent text-white overflow-hidden relative">
              <div className="relative z-10 flex flex-col items-center">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mb-4">
                  <Star className="w-8 h-8 text-yellow-300 fill-yellow-300" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Premium DM Access</h3>
                <p className="text-white/80 text-sm mb-6">Connect directly with your favorite idols with our exclusive messaging service.</p>
                <ul className="text-left space-y-3 mb-8 w-full">
                  <li className="flex items-center gap-2 text-sm"><Lock className="w-4 h-4 text-white/60" /> Private 1-on-1 conversations</li>
                  <li className="flex items-center gap-2 text-sm"><Lock className="w-4 h-4 text-white/60" /> Exclusive voice messages</li>
                  <li className="flex items-center gap-2 text-sm"><Lock className="w-4 h-4 text-white/60" /> High-priority replies</li>
                </ul>
                <Button onClick={() => setHasPremium(true)} className="w-full bg-white text-primary hover:bg-white/90 rounded-full h-12 text-lg font-bold">
                  Subscribe for $4.99/mo
                </Button>
              </div>
              <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
            </Card>
          </div>
        ) : (
          <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-6 overflow-hidden">
            {/* Conversations List */}
            <div className="space-y-3 overflow-y-auto pr-2">
              <div className="p-3 bg-white rounded-2xl shadow-sm flex items-center gap-3 cursor-pointer border-2 border-primary">
                <Avatar className="ring-2 ring-primary ring-offset-2">
                  <AvatarImage src="https://picsum.photos/seed/kael/100/100" />
                  <AvatarFallback>K</AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center mb-0.5">
                    <span className="font-bold text-sm truncate">Kael (BONFIRE)</span>
                    <span className="text-[10px] text-muted-foreground">12:45 PM</span>
                  </div>
                  <p className="text-xs text-primary font-medium truncate">Hey! Thanks for the support today :)</p>
                </div>
              </div>

              {[1, 2].map(i => (
                <div key={i} className="p-3 bg-white rounded-2xl shadow-sm flex items-center gap-3 cursor-pointer hover:bg-slate-50 transition-colors">
                  <Avatar>
                    <AvatarImage src={`https://picsum.photos/seed/artist${i}/100/100`} />
                    <AvatarFallback>A</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-center mb-0.5">
                      <span className="font-bold text-sm truncate">Artist Name</span>
                      <span className="text-[10px] text-muted-foreground">Yesterday</span>
                    </div>
                    <p className="text-xs text-muted-foreground truncate">Last message content goes here...</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Chat Area */}
            <div className="md:col-span-2 bg-white rounded-3xl shadow-sm flex flex-col overflow-hidden">
              <div className="p-4 border-b flex items-center gap-3">
                <Avatar>
                  <AvatarImage src="https://picsum.photos/seed/kael/100/100" />
                  <AvatarFallback>K</AvatarFallback>
                </Avatar>
                <div>
                  <h4 className="font-bold text-sm">Kael (BONFIRE)</h4>
                  <Badge variant="secondary" className="text-[8px] bg-green-100 text-green-600 border-none px-1.5 h-4">Online</Badge>
                </div>
              </div>

              <div className="flex-1 p-4 overflow-y-auto space-y-4">
                <div className="flex justify-start">
                  <div className="bg-slate-100 rounded-2xl rounded-tl-none p-3 max-w-[80%] text-sm">
                    Hi! I'm so happy you joined my private chat room.
                  </div>
                </div>
                <div className="flex justify-end">
                  <div className="bg-primary text-white rounded-2xl rounded-tr-none p-3 max-w-[80%] text-sm">
                    I'm so excited! I've been waiting for this for so long.
                  </div>
                </div>
                <div className="flex justify-start">
                  <div className="bg-slate-100 rounded-2xl rounded-tl-none p-3 max-w-[80%] text-sm">
                    Hey! Thanks for the support today :)
                  </div>
                </div>
              </div>

              <div className="p-4 border-t flex gap-2">
                <Input placeholder="Write a message..." className="rounded-full bg-slate-50 border-none focus-visible:ring-1" />
                <Button size="icon" className="rounded-full bg-primary shrink-0">
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}
