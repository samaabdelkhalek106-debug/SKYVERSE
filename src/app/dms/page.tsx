'use client';

import { useState, useEffect } from 'react';
import AppShell from '@/components/layout/AppShell';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { MessageCircle, Send, Star, Lock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { store } from '@/lib/store';
import { DMRequest, UserProfile } from '@/lib/types';

export default function DMPage() {
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [activeDM, setActiveDM] = useState<DMRequest | null>(null);
  const [dms, setDMs] = useState<DMRequest[]>([]);

  useEffect(() => {
    const user = store.getUser('fan-1');
    if (user) {
      setCurrentUser(user);
      const userDMs = store.getDMRequests(user.id);
      setDMs(userDMs);
      if (userDMs.length > 0) setActiveDM(userDMs[0]);
    }
  }, []);

  const hasPremium = currentUser?.hasPremiumDM;

  return (
    <AppShell userRole="fan">
      <div className="flex flex-col h-[calc(100vh-128px)] md:h-[calc(100vh-160px)] px-4 py-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold font-headline text-accent">Messages</h1>
          <Button variant="outline" size="sm" className="rounded-full border-primary text-primary">
            Requests ({dms.filter(d => d.status === 'pending').length})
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
                <Button className="w-full bg-white text-primary hover:bg-white/90 rounded-full h-12 text-lg font-bold">
                  Subscribe for $4.99/mo
                </Button>
              </div>
            </Card>
          </div>
        ) : (
          <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-6 overflow-hidden">
            {/* Conversations List */}
            <div className="space-y-3 overflow-y-auto pr-2">
              {dms.map(dm => (
                <div 
                  key={dm.id} 
                  onClick={() => setActiveDM(dm)}
                  className={`p-3 bg-white rounded-2xl shadow-sm flex items-center gap-3 cursor-pointer border-2 transition-all ${activeDM?.id === dm.id ? 'border-primary' : 'border-transparent hover:bg-slate-50'}`}
                >
                  <Avatar className={activeDM?.id === dm.id ? 'ring-2 ring-primary ring-offset-2' : ''}>
                    <AvatarImage src={dm.receiverAvatar} />
                    <AvatarFallback>{dm.receiverName[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-center mb-0.5">
                      <span className="font-bold text-sm truncate">{dm.receiverName}</span>
                      <span className="text-[10px] text-muted-foreground">Recent</span>
                    </div>
                    <p className="text-xs text-muted-foreground truncate">
                      {dm.status === 'pending' ? 'Request pending...' : 'Hey! Thanks for the support today :)'}
                    </p>
                  </div>
                </div>
              ))}
              {dms.length === 0 && (
                <div className="text-center py-12 text-muted-foreground text-sm">
                  No conversations yet. Start one from a community!
                </div>
              )}
            </div>

            {/* Chat Area */}
            {activeDM ? (
              <div className="md:col-span-2 bg-white rounded-3xl shadow-sm flex flex-col overflow-hidden border border-primary/10">
                <div className="p-4 border-b flex items-center gap-3 bg-primary/5">
                  <Avatar>
                    <AvatarImage src={activeDM.receiverAvatar} />
                    <AvatarFallback>{activeDM.receiverName[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-bold text-sm">{activeDM.receiverName}</h4>
                    <Badge variant="secondary" className="text-[8px] bg-green-100 text-green-600 border-none px-1.5 h-4">Online</Badge>
                  </div>
                </div>

                <div className="flex-1 p-4 overflow-y-auto space-y-4">
                  {activeDM.status === 'pending' ? (
                    <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
                      <div className="bg-slate-100 p-6 rounded-3xl max-w-sm">
                        <MessageCircle className="w-10 h-10 text-primary mx-auto mb-2" />
                        <h4 className="font-bold mb-1">Waiting for acceptance</h4>
                        <p className="text-xs text-muted-foreground">Your message request is waiting to be accepted by {activeDM.receiverName}.</p>
                      </div>
                    </div>
                  ) : (
                    <>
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
                    </>
                  )}
                </div>

                <div className="p-4 border-t flex gap-2">
                  <Input 
                    placeholder="Write a message..." 
                    disabled={activeDM.status === 'pending'}
                    className="rounded-full bg-slate-50 border-none focus-visible:ring-1" 
                  />
                  <Button size="icon" className="rounded-full bg-primary shrink-0" disabled={activeDM.status === 'pending'}>
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ) : (
              <div className="md:col-span-2 flex items-center justify-center bg-white rounded-3xl shadow-sm border border-primary/10">
                <p className="text-muted-foreground text-sm">Select a conversation to start chatting</p>
              </div>
            )}
          </div>
        )}
      </div>
    </AppShell>
  );
}
